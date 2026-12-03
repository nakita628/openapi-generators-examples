import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArnSchema = type('string').configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const IngestionIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'IngestionId' })

export type IngestionId = typeof IngestionIdSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const StatusCodeSchema = type('number.integer').configure({ ref: 'StatusCode' })

export type StatusCode = typeof StatusCodeSchema.infer

export const CancelIngestionResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data ingestion.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('An ID for the ingestion.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CancelIngestionResponse' })

export type CancelIngestionResponse = typeof CancelIngestionResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ResourceExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceExistsException',
})

export type ResourceExistsException = typeof ResourceExistsExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AwsAccountId' })

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const NamespaceSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Namespace' })

export type Namespace = typeof NamespaceSchema.infer

export const AccountCustomizationSchema = type({
  'DefaultTheme?': type(ArnSchema).and(
    type('unknown').describe('The default theme for this Amazon QuickSight subscription.'),
  ),
  'DefaultEmailCustomizationTemplate?': type(ArnSchema).and(
    type('unknown').describe('The default email customization template.'),
  ),
})
  .describe(
    'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
  )
  .configure({ ref: 'AccountCustomization' })

export type AccountCustomization = typeof AccountCustomizationSchema.infer

export const CreateAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the customization that you created for this Amazon Web Services account.',
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID for the Amazon Web Services account that you want to customize Amazon QuickSight for.',
    ),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe("The namespace associated with the customization you're creating. "),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're adding in the current Amazon Web Services Region. ",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateAccountCustomizationResponse' })

export type CreateAccountCustomizationResponse =
  typeof CreateAccountCustomizationResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('Tag key.')),
  Value: type(TagValueSchema).and(type('unknown').describe('Tag value.')),
})
  .describe(
    'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ResourceUnavailableException',
})

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const SignupResponseSchema = type({
  'IAMUser?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that is <code>TRUE</code> if the Amazon QuickSight uses IAM as an authentication method.',
    ),
  ),
  'userLoginName?': type(StringSchema).and(
    type('unknown').describe('The user login name for your Amazon QuickSight account.'),
  ),
  'accountName?': type(StringSchema).and(
    type('unknown').describe('The name of your Amazon QuickSight account.'),
  ),
  'directoryType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of Active Directory that is being used to authenticate the Amazon QuickSight account. Valid values are <code>SIMPLE_AD</code>, <code>AD_CONNECTOR</code>, and <code>MICROSOFT_AD</code>.',
    ),
  ),
})
  .describe(
    'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
  )
  .configure({ ref: 'SignupResponse' })

export type SignupResponse = typeof SignupResponseSchema.infer

export const CreateAccountSubscriptionResponseSchema = type({
  'SignupResponse?': type(SignupResponseSchema).and(
    type('unknown').describe(
      'A <code>SignupResponse</code> object that returns information about a newly created Amazon QuickSight account.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateAccountSubscriptionResponse' })

export type CreateAccountSubscriptionResponse = typeof CreateAccountSubscriptionResponseSchema.infer

export const PreconditionNotMetExceptionSchema = type('unknown').configure({
  ref: 'PreconditionNotMetException',
})

export type PreconditionNotMetException = typeof PreconditionNotMetExceptionSchema.infer

export const ShortRestrictiveResourceIdSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ShortRestrictiveResourceId' })

export type ShortRestrictiveResourceId = typeof ShortRestrictiveResourceIdSchema.infer

export const ResourceStatusSchema = type(
  "'CREATION_IN_PROGRESS' | 'CREATION_SUCCESSFUL' | 'CREATION_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_FAILED' | 'DELETED'",
).configure({ ref: 'ResourceStatus' })

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const CreateAnalysisResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the analysis.')),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the creation of the analysis. '),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateAnalysisResponse' })

export type CreateAnalysisResponse = typeof CreateAnalysisResponseSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/.*\S.*/)
  .configure({ ref: 'NonEmptyString' })

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const SensitiveStringSchema = type('string').configure({ ref: 'SensitiveString' })

export type SensitiveString = typeof SensitiveStringSchema.infer

export const SensitiveStringListSchema = type(SensitiveStringSchema)
  .array()
  .configure({ ref: 'SensitiveStringList' })

export type SensitiveStringList = typeof SensitiveStringListSchema.infer

export const StringParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for a string parameter.'),
  ),
  Values: type(SensitiveStringListSchema).and(
    type('unknown').describe('The values of a string parameter.'),
  ),
})
  .describe('A string parameter.')
  .configure({ ref: 'StringParameter' })

export type StringParameter = typeof StringParameterSchema.infer

export const StringParameterListSchema = type(type(StringParameterSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'StringParameterList' })

export type StringParameterList = typeof StringParameterListSchema.infer

export const SensitiveLongSchema = type('number.integer').configure({ ref: 'SensitiveLong' })

export type SensitiveLong = typeof SensitiveLongSchema.infer

export const SensitiveLongListSchema = type(SensitiveLongSchema)
  .array()
  .configure({ ref: 'SensitiveLongList' })

export type SensitiveLongList = typeof SensitiveLongListSchema.infer

export const IntegerParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the integer parameter.'),
  ),
  Values: type(SensitiveLongListSchema).and(
    type('unknown').describe('The values for the integer parameter.'),
  ),
})
  .describe('An integer parameter.')
  .configure({ ref: 'IntegerParameter' })

export type IntegerParameter = typeof IntegerParameterSchema.infer

export const IntegerParameterListSchema = type(type(IntegerParameterSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'IntegerParameterList' })

export type IntegerParameterList = typeof IntegerParameterListSchema.infer

export const SensitiveDoubleSchema = type('number').configure({ ref: 'SensitiveDouble' })

export type SensitiveDouble = typeof SensitiveDoubleSchema.infer

export const SensitiveDoubleListSchema = type(SensitiveDoubleSchema)
  .array()
  .configure({ ref: 'SensitiveDoubleList' })

export type SensitiveDoubleList = typeof SensitiveDoubleListSchema.infer

export const DecimalParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for the decimal parameter.'),
  ),
  Values: type(SensitiveDoubleListSchema).and(
    type('unknown').describe('The values for the decimal parameter.'),
  ),
})
  .describe('A decimal parameter.')
  .configure({ ref: 'DecimalParameter' })

export type DecimalParameter = typeof DecimalParameterSchema.infer

export const DecimalParameterListSchema = type(type(DecimalParameterSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DecimalParameterList' })

export type DecimalParameterList = typeof DecimalParameterListSchema.infer

export const SensitiveTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'SensitiveTimestamp' })

export type SensitiveTimestamp = typeof SensitiveTimestampSchema.infer

export const SensitiveTimestampListSchema = type(SensitiveTimestampSchema)
  .array()
  .configure({ ref: 'SensitiveTimestampList' })

export type SensitiveTimestampList = typeof SensitiveTimestampListSchema.infer

export const DateTimeParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for the date-time parameter.'),
  ),
  Values: type(SensitiveTimestampListSchema).and(
    type('unknown').describe('The values for the date-time parameter.'),
  ),
})
  .describe('A date-time parameter.')
  .configure({ ref: 'DateTimeParameter' })

export type DateTimeParameter = typeof DateTimeParameterSchema.infer

export const DateTimeParameterListSchema = type(type(DateTimeParameterSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DateTimeParameterList' })

export type DateTimeParameterList = typeof DateTimeParameterListSchema.infer

export const PrincipalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const ActionListSchema = type(type(StringSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'ActionList' })

export type ActionList = typeof ActionListSchema.infer

export const ResourcePermissionSchema = type({
  Principal: type(PrincipalSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the principal. This can be one of the following:</p> <ul> <li> <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p> </li> <li> <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p> </li> <li> <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.) </p> </li> </ul>',
    ),
  ),
  Actions: type(ActionListSchema).and(
    type('unknown').describe('The IAM action to grant or revoke permissions on.'),
  ),
})
  .describe('Permission for the resource.')
  .configure({ ref: 'ResourcePermission' })

export type ResourcePermission = typeof ResourcePermissionSchema.infer

export const DataSetReferenceSchema = type({
  DataSetPlaceholder: type(NonEmptyStringSchema).and(
    type('unknown').describe('Dataset placeholder.'),
  ),
  DataSetArn: type(ArnSchema).and(type('unknown').describe('Dataset Amazon Resource Name (ARN).')),
})
  .describe('Dataset reference.')
  .configure({ ref: 'DataSetReference' })

export type DataSetReference = typeof DataSetReferenceSchema.infer

export const DataSetReferenceListSchema = type(type(DataSetReferenceSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DataSetReferenceList' })

export type DataSetReferenceList = typeof DataSetReferenceListSchema.infer

export const AnalysisSourceTemplateSchema = type({
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe('The dataset references of the source template of an analysis.'),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source template of an analysis.',
    ),
  ),
})
  .describe('The source template of an analysis.')
  .configure({ ref: 'AnalysisSourceTemplate' })

export type AnalysisSourceTemplate = typeof AnalysisSourceTemplateSchema.infer

export const DataSetIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'DataSetIdentifier' })

export type DataSetIdentifier = typeof DataSetIdentifierSchema.infer

export const DataSetIdentifierDeclarationSchema = type({
  Identifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe("The identifier of the data set, typically the data set's name."),
  ),
  DataSetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data set.'),
  ),
})
  .describe('A data set.')
  .configure({ ref: 'DataSetIdentifierDeclaration' })

export type DataSetIdentifierDeclaration = typeof DataSetIdentifierDeclarationSchema.infer

export const DataSetIdentifierDeclarationListSchema = type(
  type(DataSetIdentifierDeclarationSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'DataSetIdentifierDeclarationList' })

export type DataSetIdentifierDeclarationList = typeof DataSetIdentifierDeclarationListSchema.infer

export const SheetTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'SheetTitle' })

export type SheetTitle = typeof SheetTitleSchema.infer

export const SheetDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'SheetDescription' })

export type SheetDescription = typeof SheetDescriptionSchema.infer

export const SheetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'SheetName' })

export type SheetName = typeof SheetNameSchema.infer

export const SheetControlTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'SheetControlTitle' })

export type SheetControlTitle = typeof SheetControlTitleSchema.infer

export const ParameterNameSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ParameterName' })

export type ParameterName = typeof ParameterNameSchema.infer

export const VisibilitySchema = type("'HIDDEN' | 'VISIBLE'").configure({ ref: 'Visibility' })

export type Visibility = typeof VisibilitySchema.infer

export const RelativeFontSizeSchema = type(
  "'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE'",
).configure({ ref: 'RelativeFontSize' })

export type RelativeFontSize = typeof RelativeFontSizeSchema.infer

export const FontSizeSchema = type({
  'Relative?': type(RelativeFontSizeSchema).and(
    type('unknown').describe(
      'The lexical name for the text size, proportional to its surrounding context.',
    ),
  ),
})
  .describe('The option that determines the text display size.')
  .configure({ ref: 'FontSize' })

export type FontSize = typeof FontSizeSchema.infer

export const FontDecorationSchema = type("'UNDERLINE' | 'NONE'").configure({
  ref: 'FontDecoration',
})

export type FontDecoration = typeof FontDecorationSchema.infer

export const HexColorSchema = type('string')
  .and(/^#[A-F0-9]{6}$/)
  .configure({ ref: 'HexColor' })

export type HexColor = typeof HexColorSchema.infer

export const FontWeightNameSchema = type("'NORMAL' | 'BOLD'").configure({ ref: 'FontWeightName' })

export type FontWeightName = typeof FontWeightNameSchema.infer

export const FontWeightSchema = type({
  'Name?': type(FontWeightNameSchema).and(
    type('unknown').describe('The lexical name for the level of boldness of the text display.'),
  ),
})
  .describe('The option that determines the text display weight, or boldness.')
  .configure({ ref: 'FontWeight' })

export type FontWeight = typeof FontWeightSchema.infer

export const FontStyleSchema = type("'NORMAL' | 'ITALIC'").configure({ ref: 'FontStyle' })

export type FontStyle = typeof FontStyleSchema.infer

export const FontConfigurationSchema = type({
  'FontSize?': type(FontSizeSchema).and(
    type('unknown').describe('The option that determines the text display size.'),
  ),
  'FontDecoration?': type(FontDecorationSchema).and(
    type('unknown').describe('Determines the appearance of decorative lines on the text.'),
  ),
  'FontColor?': type(HexColorSchema).and(
    type('unknown').describe('Determines the color of the text.'),
  ),
  'FontWeight?': type(FontWeightSchema).and(
    type('unknown').describe('The option that determines the text display weight, or boldness.'),
  ),
  'FontStyle?': type(FontStyleSchema).and(
    type('unknown').describe(
      'Determines the text display face that is inherited by the given font family.',
    ),
  ),
})
  .describe('Configures the display properties of the given text.')
  .configure({ ref: 'FontConfiguration' })

export type FontConfiguration = typeof FontConfigurationSchema.infer

export const LabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the label is visible.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the label.'),
  ),
  'CustomLabel?': type(StringSchema).and(type('unknown').describe('The text for the label.')),
})
  .describe('The share label options for the labels.')
  .configure({ ref: 'LabelOptions' })

export type LabelOptions = typeof LabelOptionsSchema.infer

export const DateTimeFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DateTimeFormat' })

export type DateTimeFormat = typeof DateTimeFormatSchema.infer

export const DateTimePickerControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Customize how dates are formatted in controls.'),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'DateTimePickerControlDisplayOptions' })

export type DateTimePickerControlDisplayOptions =
  typeof DateTimePickerControlDisplayOptionsSchema.infer

export const ParameterDateTimePickerControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  'DisplayOptions?': type(DateTimePickerControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control from a date parameter that specifies date and time.')
  .configure({ ref: 'ParameterDateTimePickerControl' })

export type ParameterDateTimePickerControl = typeof ParameterDateTimePickerControlSchema.infer

export const ListControlSearchOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the search options in a list control.',
    ),
  ),
})
  .describe('The configuration of the search options in a list control.')
  .configure({ ref: 'ListControlSearchOptions' })

export type ListControlSearchOptions = typeof ListControlSearchOptionsSchema.infer

export const ListControlSelectAllOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the <code>Select all</code> options in a list control.',
    ),
  ),
})
  .describe('The configuration of the <code>Select all</code> options in a list control.')
  .configure({ ref: 'ListControlSelectAllOptions' })

export type ListControlSelectAllOptions = typeof ListControlSelectAllOptionsSchema.infer

export const ListControlDisplayOptionsSchema = type({
  'SearchOptions?': type(ListControlSearchOptionsSchema).and(
    type('unknown').describe('The configuration of the search options in a list control.'),
  ),
  'SelectAllOptions?': type(ListControlSelectAllOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the <code>Select all</code> options in a list control.',
    ),
  ),
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'ListControlDisplayOptions' })

export type ListControlDisplayOptions = typeof ListControlDisplayOptionsSchema.infer

export const SheetControlListTypeSchema = type("'MULTI_SELECT' | 'SINGLE_SELECT'").configure({
  ref: 'SheetControlListType',
})

export type SheetControlListType = typeof SheetControlListTypeSchema.infer

export const ParameterSelectableValueListSchema = type(type(StringSchema).array())
  .and(type('unknown[] <= 50000'))
  .configure({ ref: 'ParameterSelectableValueList' })

export type ParameterSelectableValueList = typeof ParameterSelectableValueListSchema.infer

export const ColumnNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ColumnName' })

export type ColumnName = typeof ColumnNameSchema.infer

export const ColumnIdentifierSchema = type({
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that the column belongs to.'),
  ),
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('The name of the column.')),
})
  .describe('A column of a data set.')
  .configure({ ref: 'ColumnIdentifier' })

export type ColumnIdentifier = typeof ColumnIdentifierSchema.infer

export const ParameterSelectableValuesSchema = type({
  'Values?': type(ParameterSelectableValueListSchema).and(
    type('unknown').describe('The values that are used in <code>ParameterSelectableValues</code>.'),
  ),
  'LinkToDataSetColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column identifier that fetches values from the data set.'),
  ),
})
  .describe('A list of selectable values that are used in a control.')
  .configure({ ref: 'ParameterSelectableValues' })

export type ParameterSelectableValues = typeof ParameterSelectableValuesSchema.infer

export const CascadingControlSourceSchema = type({
  'SourceSheetControlId?': type(StringSchema).and(
    type('unknown').describe(
      'The source sheet control ID of a <code>CascadingControlSource</code>.',
    ),
  ),
  'ColumnToMatch?': type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column identifier that determines which column to look up for the source sheet control.',
    ),
  ),
})
  .describe('The source controls that are used in a <code>CascadingControlConfiguration</code>.')
  .configure({ ref: 'CascadingControlSource' })

export type CascadingControlSource = typeof CascadingControlSourceSchema.infer

export const CascadingControlSourceListSchema = type(type(CascadingControlSourceSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'CascadingControlSourceList' })

export type CascadingControlSourceList = typeof CascadingControlSourceListSchema.infer

export const CascadingControlConfigurationSchema = type({
  'SourceControls?': type(CascadingControlSourceListSchema).and(
    type('unknown').describe(
      'A list of source controls that determine the values that are used in the current control.',
    ),
  ),
})
  .describe(
    "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
  )
  .configure({ ref: 'CascadingControlConfiguration' })

export type CascadingControlConfiguration = typeof CascadingControlConfigurationSchema.infer

export const ParameterListControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterListControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterListControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe('The source parameter name of the <code>ParameterListControl</code>.'),
  ),
  'DisplayOptions?': type(ListControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe('The type of <code>ParameterListControl</code>.'),
  ),
  'SelectableValues?': type(ParameterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
})
  .describe(
    'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
  )
  .configure({ ref: 'ParameterListControl' })

export type ParameterListControl = typeof ParameterListControlSchema.infer

export const DropDownControlDisplayOptionsSchema = type({
  'SelectAllOptions?': type(ListControlSelectAllOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the <code>Select all</code> options in a dropdown control.',
    ),
  ),
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'DropDownControlDisplayOptions' })

export type DropDownControlDisplayOptions = typeof DropDownControlDisplayOptionsSchema.infer

export const ParameterDropDownControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterDropDownControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterDropDownControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterDropDownControl</code>.',
    ),
  ),
  'DisplayOptions?': type(DropDownControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      'The type parameter name of the <code>ParameterDropDownControl</code>.',
    ),
  ),
  'SelectableValues?': type(ParameterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
})
  .describe(
    'A control to display a dropdown list with buttons that are used to select a single value.',
  )
  .configure({ ref: 'ParameterDropDownControl' })

export type ParameterDropDownControl = typeof ParameterDropDownControlSchema.infer

export const TextControlPlaceholderOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the placeholder options in a text control.',
    ),
  ),
})
  .describe('The configuration of the placeholder options in a text control.')
  .configure({ ref: 'TextControlPlaceholderOptions' })

export type TextControlPlaceholderOptions = typeof TextControlPlaceholderOptionsSchema.infer

export const TextFieldControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'PlaceholderOptions?': type(TextControlPlaceholderOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the placeholder options in a text field control.',
    ),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'TextFieldControlDisplayOptions' })

export type TextFieldControlDisplayOptions = typeof TextFieldControlDisplayOptionsSchema.infer

export const ParameterTextFieldControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterTextFieldControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterTextFieldControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterTextFieldControl</code>.',
    ),
  ),
  'DisplayOptions?': type(TextFieldControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control to display a text box that is used to enter a single entry.')
  .configure({ ref: 'ParameterTextFieldControl' })

export type ParameterTextFieldControl = typeof ParameterTextFieldControlSchema.infer

export const TextAreaControlDelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'TextAreaControlDelimiter' })

export type TextAreaControlDelimiter = typeof TextAreaControlDelimiterSchema.infer

export const TextAreaControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'PlaceholderOptions?': type(TextControlPlaceholderOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the placeholder options in a text area control.',
    ),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'TextAreaControlDisplayOptions' })

export type TextAreaControlDisplayOptions = typeof TextAreaControlDisplayOptionsSchema.infer

export const ParameterTextAreaControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterTextAreaControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterTextAreaControl</code>.',
    ),
  ),
  'Delimiter?': type(TextAreaControlDelimiterSchema).and(
    type('unknown').describe('The delimiter that is used to separate the lines in text.'),
  ),
  'DisplayOptions?': type(TextAreaControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control to display a text box that is used to enter multiple entries.')
  .configure({ ref: 'ParameterTextAreaControl' })

export type ParameterTextAreaControl = typeof ParameterTextAreaControlSchema.infer

export const SliderControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'SliderControlDisplayOptions' })

export type SliderControlDisplayOptions = typeof SliderControlDisplayOptionsSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const ParameterSliderControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterSliderControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterSliderControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterSliderControl</code>.',
    ),
  ),
  'DisplayOptions?': type(SliderControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  MaximumValue: type(DoubleSchema).and(
    type('unknown').describe('The smaller value that is displayed at the left of the slider.'),
  ),
  MinimumValue: type(DoubleSchema).and(
    type('unknown').describe('The larger value that is displayed at the right of the slider.'),
  ),
  StepSize: type(DoubleSchema).and(
    type('unknown').describe('The number of increments that the slider bar is divided into.'),
  ),
})
  .describe(
    'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  )
  .configure({ ref: 'ParameterSliderControl' })

export type ParameterSliderControl = typeof ParameterSliderControlSchema.infer

export const ParameterControlSchema = type({
  'DateTimePicker?': type(ParameterDateTimePickerControlSchema).and(
    type('unknown').describe('A control from a date parameter that specifies date and time.'),
  ),
  'List?': type(ParameterListControlSchema).and(
    type('unknown').describe(
      'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
    ),
  ),
  'Dropdown?': type(ParameterDropDownControlSchema).and(
    type('unknown').describe(
      'A control to display a dropdown list with buttons that are used to select a single value.',
    ),
  ),
  'TextField?': type(ParameterTextFieldControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter a single entry.',
    ),
  ),
  'TextArea?': type(ParameterTextAreaControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter multiple entries.',
    ),
  ),
  'Slider?': type(ParameterSliderControlSchema).and(
    type('unknown').describe(
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
    ),
  ),
})
  .describe(
    '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ParameterControl' })

export type ParameterControl = typeof ParameterControlSchema.infer

export const ParameterControlListSchema = type(type(ParameterControlSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'ParameterControlList' })

export type ParameterControlList = typeof ParameterControlListSchema.infer

export const SheetControlDateTimePickerTypeSchema = type(
  "'SINGLE_VALUED' | 'DATE_RANGE'",
).configure({ ref: 'SheetControlDateTimePickerType' })

export type SheetControlDateTimePickerType = typeof SheetControlDateTimePickerTypeSchema.infer

export const FilterDateTimePickerControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterDateTimePickerControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterDateTimePickerControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The source filter ID of the <code>FilterDateTimePickerControl</code>.',
    ),
  ),
  'DisplayOptions?': type(DateTimePickerControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlDateTimePickerTypeSchema).and(
    type('unknown').describe(
      '<p>The date time picker type of a <code>FilterDateTimePickerControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_VALUED</code>: The filter condition is a fixed date.</p> </li> <li> <p> <code>DATE_RANGE</code>: The filter condition is a date time range.</p> </li> </ul>',
    ),
  ),
})
  .describe('A control from a date filter that is used to specify date and time.')
  .configure({ ref: 'FilterDateTimePickerControl' })

export type FilterDateTimePickerControl = typeof FilterDateTimePickerControlSchema.infer

export const FilterSelectableValuesSchema = type({
  'Values?': type(ParameterSelectableValueListSchema).and(
    type('unknown').describe(
      'The values that are used in the <code>FilterSelectableValues</code>.',
    ),
  ),
})
  .describe('A list of selectable values that are used in a control.')
  .configure({ ref: 'FilterSelectableValues' })

export type FilterSelectableValues = typeof FilterSelectableValuesSchema.infer

export const FilterListControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterListControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterListControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterListControl</code>.'),
  ),
  'DisplayOptions?': type(ListControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      '<p>The type of <code>FilterListControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from the list.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from the list.</p> </li> </ul>',
    ),
  ),
  'SelectableValues?': type(FilterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
})
  .describe(
    'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
  )
  .configure({ ref: 'FilterListControl' })

export type FilterListControl = typeof FilterListControlSchema.infer

export const FilterDropDownControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterDropDownControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterDropDownControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterDropDownControl</code>.'),
  ),
  'DisplayOptions?': type(DropDownControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of the <code>FilterDropDownControl</code>.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the <code>FilterDropDownControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from a dropdown menu.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from a dropdown menu.</p> </li> </ul>',
    ),
  ),
  'SelectableValues?': type(FilterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
})
  .describe(
    'A control to display a dropdown list with buttons that are used to select a single value.',
  )
  .configure({ ref: 'FilterDropDownControl' })

export type FilterDropDownControl = typeof FilterDropDownControlSchema.infer

export const FilterTextFieldControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextFieldControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextFieldControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextFieldControl</code>.'),
  ),
  'DisplayOptions?': type(TextFieldControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control to display a text box that is used to enter a single entry.')
  .configure({ ref: 'FilterTextFieldControl' })

export type FilterTextFieldControl = typeof FilterTextFieldControlSchema.infer

export const FilterTextAreaControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextAreaControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextAreaControl</code>.'),
  ),
  'Delimiter?': type(TextAreaControlDelimiterSchema).and(
    type('unknown').describe('The delimiter that is used to separate the lines in text.'),
  ),
  'DisplayOptions?': type(TextAreaControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control to display a text box that is used to enter multiple entries.')
  .configure({ ref: 'FilterTextAreaControl' })

export type FilterTextAreaControl = typeof FilterTextAreaControlSchema.infer

export const SheetControlSliderTypeSchema = type("'SINGLE_POINT' | 'RANGE'").configure({
  ref: 'SheetControlSliderType',
})

export type SheetControlSliderType = typeof SheetControlSliderTypeSchema.infer

export const FilterSliderControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterSliderControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterSliderControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterSliderControl</code>.'),
  ),
  'DisplayOptions?': type(SliderControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlSliderTypeSchema).and(
    type('unknown').describe(
      '<p>The type of <code>FilterSliderControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_POINT</code>: Filter against(equals) a single data point.</p> </li> <li> <p> <code>RANGE</code>: Filter data that is in a specified range.</p> </li> </ul>',
    ),
  ),
  MaximumValue: type(DoubleSchema).and(
    type('unknown').describe('The smaller value that is displayed at the left of the slider.'),
  ),
  MinimumValue: type(DoubleSchema).and(
    type('unknown').describe('The larger value that is displayed at the right of the slider.'),
  ),
  StepSize: type(DoubleSchema).and(
    type('unknown').describe('The number of increments that the slider bar is divided into.'),
  ),
})
  .describe(
    'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  )
  .configure({ ref: 'FilterSliderControl' })

export type FilterSliderControl = typeof FilterSliderControlSchema.infer

export const RelativeDateTimeControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Customize how dates are formatted in controls.'),
  ),
})
  .describe('The display options of a control.')
  .configure({ ref: 'RelativeDateTimeControlDisplayOptions' })

export type RelativeDateTimeControlDisplayOptions =
  typeof RelativeDateTimeControlDisplayOptionsSchema.infer

export const FilterRelativeDateTimeControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextAreaControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextAreaControl</code>.'),
  ),
  'DisplayOptions?': type(RelativeDateTimeControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
})
  .describe('A control from a date filter that is used to specify the relative date.')
  .configure({ ref: 'FilterRelativeDateTimeControl' })

export type FilterRelativeDateTimeControl = typeof FilterRelativeDateTimeControlSchema.infer

export const FilterControlSchema = type({
  'DateTimePicker?': type(FilterDateTimePickerControlSchema).and(
    type('unknown').describe('A control from a date filter that is used to specify date and time.'),
  ),
  'List?': type(FilterListControlSchema).and(
    type('unknown').describe(
      'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
    ),
  ),
  'Dropdown?': type(FilterDropDownControlSchema).and(
    type('unknown').describe(
      'A control to display a dropdown list with buttons that are used to select a single value.',
    ),
  ),
  'TextField?': type(FilterTextFieldControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter a single entry.',
    ),
  ),
  'TextArea?': type(FilterTextAreaControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter multiple entries.',
    ),
  ),
  'Slider?': type(FilterSliderControlSchema).and(
    type('unknown').describe(
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
    ),
  ),
  'RelativeDateTime?': type(FilterRelativeDateTimeControlSchema).and(
    type('unknown').describe(
      'A control from a date filter that is used to specify the relative date.',
    ),
  ),
})
  .describe(
    '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FilterControl' })

export type FilterControl = typeof FilterControlSchema.infer

export const FilterControlListSchema = type(type(FilterControlSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'FilterControlList' })

export type FilterControlList = typeof FilterControlListSchema.infer

export const ShortPlainTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ShortPlainText' })

export type ShortPlainText = typeof ShortPlainTextSchema.infer

export const ShortRichTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ShortRichText' })

export type ShortRichText = typeof ShortRichTextSchema.infer

export const ShortFormatTextSchema = type({
  'PlainText?': type(ShortPlainTextSchema).and(type('unknown').describe('Plain text format.')),
  'RichText?': type(ShortRichTextSchema).and(
    type('unknown').describe(
      'Rich text. Examples of rich text include bold, underline, and italics.',
    ),
  ),
})
  .describe(
    '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ShortFormatText' })

export type ShortFormatText = typeof ShortFormatTextSchema.infer

export const VisualTitleLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the title label.'),
  ),
  'FormatText?': type(ShortFormatTextSchema).and(
    type('unknown').describe(
      'The short text format of the title label, such as plain text or rich text.',
    ),
  ),
})
  .describe('The title label options for a visual.')
  .configure({ ref: 'VisualTitleLabelOptions' })

export type VisualTitleLabelOptions = typeof VisualTitleLabelOptionsSchema.infer

export const LongPlainTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'LongPlainText' })

export type LongPlainText = typeof LongPlainTextSchema.infer

export const LongRichTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'LongRichText' })

export type LongRichText = typeof LongRichTextSchema.infer

export const LongFormatTextSchema = type({
  'PlainText?': type(LongPlainTextSchema).and(type('unknown').describe('Plain text format.')),
  'RichText?': type(LongRichTextSchema).and(
    type('unknown').describe(
      'Rich text. Examples of rich text include bold, underline, and italics.',
    ),
  ),
})
  .describe(
    '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'LongFormatText' })

export type LongFormatText = typeof LongFormatTextSchema.infer

export const VisualSubtitleLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the subtitle label.'),
  ),
  'FormatText?': type(LongFormatTextSchema).and(
    type('unknown').describe(
      'The long text format of the subtitle label, such as plain text or rich text.',
    ),
  ),
})
  .describe('The subtitle label options for a visual.')
  .configure({ ref: 'VisualSubtitleLabelOptions' })

export type VisualSubtitleLabelOptions = typeof VisualSubtitleLabelOptionsSchema.infer

export const FieldIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'FieldId' })

export type FieldId = typeof FieldIdSchema.infer

export const HierarchyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'HierarchyId' })

export type HierarchyId = typeof HierarchyIdSchema.infer

export const PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const SuffixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Suffix' })

export type Suffix = typeof SuffixSchema.infer

export const NumericSeparatorSymbolSchema = type("'COMMA' | 'DOT' | 'SPACE'").configure({
  ref: 'NumericSeparatorSymbol',
})

export type NumericSeparatorSymbol = typeof NumericSeparatorSymbolSchema.infer

export const ThousandSeparatorOptionsSchema = type({
  'Symbol?': type(NumericSeparatorSymbolSchema).and(
    type('unknown').describe('Determines the thousands separator symbol.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the thousands separator.'),
  ),
})
  .describe('The options that determine the thousands separator configuration.')
  .configure({ ref: 'ThousandSeparatorOptions' })

export type ThousandSeparatorOptions = typeof ThousandSeparatorOptionsSchema.infer

export const NumericSeparatorConfigurationSchema = type({
  'DecimalSeparator?': type(NumericSeparatorSymbolSchema).and(
    type('unknown').describe('Determines the decimal separator.'),
  ),
  'ThousandsSeparator?': type(ThousandSeparatorOptionsSchema).and(
    type('unknown').describe('The options that determine the thousands separator configuration.'),
  ),
})
  .describe('The options that determine the numeric separator configuration.')
  .configure({ ref: 'NumericSeparatorConfiguration' })

export type NumericSeparatorConfiguration = typeof NumericSeparatorConfigurationSchema.infer

export const DecimalPlacesSchema = type('number.integer >= 0 & number.integer <= 20').configure({
  ref: 'DecimalPlaces',
})

export type DecimalPlaces = typeof DecimalPlacesSchema.infer

export const DecimalPlacesConfigurationSchema = type({
  DecimalPlaces: type(DecimalPlacesSchema).and(
    type('unknown').describe('The values of the decimal places.'),
  ),
})
  .describe('The option that determines the decimal places configuration.')
  .configure({ ref: 'DecimalPlacesConfiguration' })

export type DecimalPlacesConfiguration = typeof DecimalPlacesConfigurationSchema.infer

export const NumberScaleSchema = type(
  "'NONE' | 'AUTO' | 'THOUSANDS' | 'MILLIONS' | 'BILLIONS' | 'TRILLIONS'",
).configure({ ref: 'NumberScale' })

export type NumberScale = typeof NumberScaleSchema.infer

export const NegativeValueDisplayModeSchema = type("'POSITIVE' | 'NEGATIVE'").configure({
  ref: 'NegativeValueDisplayMode',
})

export type NegativeValueDisplayMode = typeof NegativeValueDisplayModeSchema.infer

export const NegativeValueConfigurationSchema = type({
  DisplayMode: type(NegativeValueDisplayModeSchema).and(
    type('unknown').describe('Determines the display mode of the negative value configuration.'),
  ),
})
  .describe('The options that determine the negative value configuration.')
  .configure({ ref: 'NegativeValueConfiguration' })

export type NegativeValueConfiguration = typeof NegativeValueConfigurationSchema.infer

export const NullStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'NullString' })

export type NullString = typeof NullStringSchema.infer

export const NullValueFormatConfigurationSchema = type({
  NullString: type(NullStringSchema).and(
    type('unknown').describe('Determines the null string of null values.'),
  ),
})
  .describe('The options that determine the null value format configuration.')
  .configure({ ref: 'NullValueFormatConfiguration' })

export type NullValueFormatConfiguration = typeof NullValueFormatConfigurationSchema.infer

export const NumberDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the number format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the number format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NumberScale?': type(NumberScaleSchema).and(
    type('unknown').describe('Determines the number scale value of the number format.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
})
  .describe('The options that determine the number display format configuration.')
  .configure({ ref: 'NumberDisplayFormatConfiguration' })

export type NumberDisplayFormatConfiguration = typeof NumberDisplayFormatConfigurationSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/[A-Z]{3}/)
  .configure({ ref: 'CurrencyCode' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CurrencyDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the currency format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the currency format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'Symbol?': type(CurrencyCodeSchema).and(
    type('unknown').describe('Determines the symbol for the currency format.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NumberScale?': type(NumberScaleSchema).and(
    type('unknown').describe('Determines the number scale value for the currency format.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
})
  .describe('The options that determine the currency display format configuration.')
  .configure({ ref: 'CurrencyDisplayFormatConfiguration' })

export type CurrencyDisplayFormatConfiguration =
  typeof CurrencyDisplayFormatConfigurationSchema.infer

export const PercentageDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the percentage format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the percentage format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
})
  .describe('The options that determine the percentage display format configuration.')
  .configure({ ref: 'PercentageDisplayFormatConfiguration' })

export type PercentageDisplayFormatConfiguration =
  typeof PercentageDisplayFormatConfigurationSchema.infer

export const NumericFormatConfigurationSchema = type({
  'NumberDisplayFormatConfiguration?': type(NumberDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the number display format configuration.'),
  ),
  'CurrencyDisplayFormatConfiguration?': type(CurrencyDisplayFormatConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the currency display format configuration.',
    ),
  ),
  'PercentageDisplayFormatConfiguration?': type(PercentageDisplayFormatConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the percentage display format configuration.',
    ),
  ),
})
  .describe(
    '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'NumericFormatConfiguration' })

export type NumericFormatConfiguration = typeof NumericFormatConfigurationSchema.infer

export const NumberFormatConfigurationSchema = type({
  'FormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric format configuration.'),
  ),
})
  .describe('Formatting configuration for number fields.')
  .configure({ ref: 'NumberFormatConfiguration' })

export type NumberFormatConfiguration = typeof NumberFormatConfigurationSchema.infer

export const NumericalDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>NumericalDimensionField</code>.',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The dimension type field with numerical type columns.')
  .configure({ ref: 'NumericalDimensionField' })

export type NumericalDimensionField = typeof NumericalDimensionFieldSchema.infer

export const StringFormatConfigurationSchema = type({
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
  'NumericFormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The formatting configuration for numeric strings.'),
  ),
})
  .describe('Formatting configuration for string fields.')
  .configure({ ref: 'StringFormatConfiguration' })

export type StringFormatConfiguration = typeof StringFormatConfigurationSchema.infer

export const CategoricalDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>CategoricalDimensionField</code>.',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The dimension type field with categorical type columns..')
  .configure({ ref: 'CategoricalDimensionField' })

export type CategoricalDimensionField = typeof CategoricalDimensionFieldSchema.infer

export const TimeGranularitySchema = type(
  "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE' | 'SECOND' | 'MILLISECOND'",
).configure({ ref: 'TimeGranularity' })

export type TimeGranularity = typeof TimeGranularitySchema.infer

export const DateTimeFormatConfigurationSchema = type({
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Determines the <code>DateTime</code> format.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
  'NumericFormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe(
      'The formatting configuration for numeric <code>DateTime</code> fields.',
    ),
  ),
})
  .describe('Formatting configuration for <code>DateTime</code> fields.')
  .configure({ ref: 'DateTimeFormatConfiguration' })

export type DateTimeFormatConfiguration = typeof DateTimeFormatConfigurationSchema.infer

export const DateDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>DateDimensionField</code>.'),
  ),
  'DateGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      '<p>The date granularity of the <code>DateDimensionField</code>. Choose one of the following options:</p> <ul> <li> <p> <code>YEAR</code> </p> </li> <li> <p> <code>QUARTER</code> </p> </li> <li> <p> <code>MONTH</code> </p> </li> <li> <p> <code>WEEK</code> </p> </li> <li> <p> <code>DAY</code> </p> </li> <li> <p> <code>HOUR</code> </p> </li> <li> <p> <code>MINUTE</code> </p> </li> <li> <p> <code>SECOND</code> </p> </li> <li> <p> <code>MILLISECOND</code> </p> </li> </ul>',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The dimension type field with date type columns.')
  .configure({ ref: 'DateDimensionField' })

export type DateDimensionField = typeof DateDimensionFieldSchema.infer

export const DimensionFieldSchema = type({
  'NumericalDimensionField?': type(NumericalDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with numerical type columns.'),
  ),
  'CategoricalDimensionField?': type(CategoricalDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with categorical type columns.'),
  ),
  'DateDimensionField?': type(DateDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with date type columns.'),
  ),
})
  .describe('The dimension type field.')
  .configure({ ref: 'DimensionField' })

export type DimensionField = typeof DimensionFieldSchema.infer

export const DimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'DimensionFieldList' })

export type DimensionFieldList = typeof DimensionFieldListSchema.infer

export const SimpleNumericalAggregationFunctionSchema = type(
  "'SUM' | 'AVERAGE' | 'MIN' | 'MAX' | 'COUNT' | 'DISTINCT_COUNT' | 'VAR' | 'VARP' | 'STDEV' | 'STDEVP' | 'MEDIAN'",
).configure({ ref: 'SimpleNumericalAggregationFunction' })

export type SimpleNumericalAggregationFunction =
  typeof SimpleNumericalAggregationFunctionSchema.infer

export const PercentileValueSchema = type('number >= 0 & number <= 100').configure({
  ref: 'PercentileValue',
})

export type PercentileValue = typeof PercentileValueSchema.infer

export const PercentileAggregationSchema = type({
  'PercentileValue?': type(PercentileValueSchema).and(
    type('unknown').describe(
      'The percentile value. This value can be any numeric constant 0–100. A percentile value of 50 computes the median value of the measure.',
    ),
  ),
})
  .describe('An aggregation based on the percentile of values in a dimension or measure.')
  .configure({ ref: 'PercentileAggregation' })

export type PercentileAggregation = typeof PercentileAggregationSchema.infer

export const NumericalAggregationFunctionSchema = type({
  'SimpleNumericalAggregation?': type(SimpleNumericalAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Built-in aggregation functions for numerical values.</p> <ul> <li> <p> <code>SUM</code>: The sum of a dimension or measure. </p> </li> <li> <p> <code>AVERAGE</code>: The average of a dimension or measure.</p> </li> <li> <p> <code>MIN</code>: The minimum value of a dimension or measure.</p> </li> <li> <p> <code>MAX</code>: The maximum value of a dimension or measure.</p> </li> <li> <p> <code>COUNT</code>: The count of a dimension or measure.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: The count of distinct values in a dimension or measure.</p> </li> <li> <p> <code>VAR</code>: The variance of a dimension or measure.</p> </li> <li> <p> <code>VARP</code>: The partitioned variance of a dimension or measure.</p> </li> <li> <p> <code>STDEV</code>: The standard deviation of a dimension or measure.</p> </li> <li> <p> <code>STDEVP</code>: The partitioned standard deviation of a dimension or measure.</p> </li> <li> <p> <code>MEDIAN</code>: The median value of a dimension or measure.</p> </li> </ul>',
    ),
  ),
  'PercentileAggregation?': type(PercentileAggregationSchema).and(
    type('unknown').describe(
      'An aggregation based on the percentile of values in a dimension or measure.',
    ),
  ),
})
  .describe('Aggregation for numerical values.')
  .configure({ ref: 'NumericalAggregationFunction' })

export type NumericalAggregationFunction = typeof NumericalAggregationFunctionSchema.infer

export const NumericalMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>NumericalMeasureField</code>.'),
  ),
  'AggregationFunction?': type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The measure type field with numerical type columns.')
  .configure({ ref: 'NumericalMeasureField' })

export type NumericalMeasureField = typeof NumericalMeasureFieldSchema.infer

export const CategoricalAggregationFunctionSchema = type("'COUNT' | 'DISTINCT_COUNT'").configure({
  ref: 'CategoricalAggregationFunction',
})

export type CategoricalAggregationFunction = typeof CategoricalAggregationFunctionSchema.infer

export const CategoricalMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>CategoricalMeasureField</code>.',
    ),
  ),
  'AggregationFunction?': type(CategoricalAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The measure type field with categorical type columns.')
  .configure({ ref: 'CategoricalMeasureField' })

export type CategoricalMeasureField = typeof CategoricalMeasureFieldSchema.infer

export const DateAggregationFunctionSchema = type(
  "'COUNT' | 'DISTINCT_COUNT' | 'MIN' | 'MAX'",
).configure({ ref: 'DateAggregationFunction' })

export type DateAggregationFunction = typeof DateAggregationFunctionSchema.infer

export const DateMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>DateMeasureField</code>.'),
  ),
  'AggregationFunction?': type(DateAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The measure type field with date type columns.')
  .configure({ ref: 'DateMeasureField' })

export type DateMeasureField = typeof DateMeasureFieldSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const CalculatedMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression in the table calculation.'),
  ),
})
  .describe('The table calculation measure field for pivot tables.')
  .configure({ ref: 'CalculatedMeasureField' })

export type CalculatedMeasureField = typeof CalculatedMeasureFieldSchema.infer

export const MeasureFieldSchema = type({
  'NumericalMeasureField?': type(NumericalMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with numerical type columns.'),
  ),
  'CategoricalMeasureField?': type(CategoricalMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with categorical type columns.'),
  ),
  'DateMeasureField?': type(DateMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with date type columns.'),
  ),
  'CalculatedMeasureField?': type(CalculatedMeasureFieldSchema).and(
    type('unknown').describe('The calculated measure field only used in pivot tables.'),
  ),
})
  .describe('The measure (metric) type field.')
  .configure({ ref: 'MeasureField' })

export type MeasureField = typeof MeasureFieldSchema.infer

export const MeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'MeasureFieldList' })

export type MeasureFieldList = typeof MeasureFieldListSchema.infer

export const TableAggregatedFieldWellsSchema = type({
  'GroupBy?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well for a pivot table. Values are grouped by group by fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are aggregated based on group by fields.',
    ),
  ),
})
  .describe('The aggregated field well for the table.')
  .configure({ ref: 'TableAggregatedFieldWells' })

export type TableAggregatedFieldWells = typeof TableAggregatedFieldWellsSchema.infer

export const FormatConfigurationSchema = type({
  'StringFormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for string fields.'),
  ),
  'NumberFormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for number fields.'),
  ),
  'DateTimeFormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for <code>DateTime</code> fields.'),
  ),
})
  .describe('The formatting configuration for all types of field.')
  .configure({ ref: 'FormatConfiguration' })

export type FormatConfiguration = typeof FormatConfigurationSchema.infer

export const UnaggregatedFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>UnaggregatedField</code>.'),
  ),
  'FormatConfiguration?': type(FormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
})
  .describe('The unaggregated field for a table.')
  .configure({ ref: 'UnaggregatedField' })

export type UnaggregatedField = typeof UnaggregatedFieldSchema.infer

export const UnaggregatedFieldListSchema = type(type(UnaggregatedFieldSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'UnaggregatedFieldList' })

export type UnaggregatedFieldList = typeof UnaggregatedFieldListSchema.infer

export const TableUnaggregatedFieldWellsSchema = type({
  'Values?': type(UnaggregatedFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are unaggregated for an unaggregated table.',
    ),
  ),
})
  .describe('The unaggregated field well for the table.')
  .configure({ ref: 'TableUnaggregatedFieldWells' })

export type TableUnaggregatedFieldWells = typeof TableUnaggregatedFieldWellsSchema.infer

export const TableFieldWellsSchema = type({
  'TableAggregatedFieldWells?': type(TableAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for the table.'),
  ),
  'TableUnaggregatedFieldWells?': type(TableUnaggregatedFieldWellsSchema).and(
    type('unknown').describe('The unaggregated field well for the table.'),
  ),
})
  .describe(
    '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'TableFieldWells' })

export type TableFieldWells = typeof TableFieldWellsSchema.infer

export const SortDirectionSchema = type("'ASC' | 'DESC'").configure({ ref: 'SortDirection' })

export type SortDirection = typeof SortDirectionSchema.infer

export const FieldSortSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The sort configuration target field.'),
  ),
  Direction: type(SortDirectionSchema).and(
    type('unknown').describe(
      '<p>The sort direction. Choose one of the following options:</p> <ul> <li> <p> <code>ASC</code>: Ascending</p> </li> <li> <p> <code>DESC</code>: Descending</p> </li> </ul>',
    ),
  ),
})
  .describe('The sort configuration for a field in a field well.')
  .configure({ ref: 'FieldSort' })

export type FieldSort = typeof FieldSortSchema.infer

export const AggregationFunctionSchema = type({
  'NumericalAggregationFunction?': type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('Aggregation for numerical values.'),
  ),
  'CategoricalAggregationFunction?': type(CategoricalAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Aggregation for categorical values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> </ul>',
    ),
  ),
  'DateAggregationFunction?': type(DateAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Aggregation for date values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> <li> <p> <code>MIN</code>: Select the smallest date value.</p> </li> <li> <p> <code>MAX</code>: Select the largest date value.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'AggregationFunction' })

export type AggregationFunction = typeof AggregationFunctionSchema.infer

export const ColumnSortSchema = type({
  SortBy: ColumnIdentifierSchema,
  Direction: type(SortDirectionSchema).and(type('unknown').describe('The sort direction.')),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function that is defined in the column sort.'),
  ),
})
  .describe('The sort configuration for a column that is not used in a field well.')
  .configure({ ref: 'ColumnSort' })

export type ColumnSort = typeof ColumnSortSchema.infer

export const FieldSortOptionsSchema = type({
  'FieldSort?': type(FieldSortSchema).and(
    type('unknown').describe('The sort configuration for a field in a field well.'),
  ),
  'ColumnSort?': type(ColumnSortSchema).and(
    type('unknown').describe(
      'The sort configuration for a column that is not used in a field well.',
    ),
  ),
})
  .describe('The field sort options in a chart configuration.')
  .configure({ ref: 'FieldSortOptions' })

export type FieldSortOptions = typeof FieldSortOptionsSchema.infer

export const RowSortListSchema = type(type(FieldSortOptionsSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'RowSortList' })

export type RowSortList = typeof RowSortListSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const PageNumberSchema = type('number.integer >= 0').configure({ ref: 'PageNumber' })

export type PageNumber = typeof PageNumberSchema.infer

export const PaginationConfigurationSchema = type({
  PageSize: type(LongSchema).and(
    type('unknown').describe('Indicates how many items render in one page.'),
  ),
  PageNumber: type(PageNumberSchema).and(type('unknown').describe('Indicates the page number.')),
})
  .describe('The pagination configuration for a table visual or boxplot.')
  .configure({ ref: 'PaginationConfiguration' })

export type PaginationConfiguration = typeof PaginationConfigurationSchema.infer

export const TableSortConfigurationSchema = type({
  'RowSort?': type(RowSortListSchema).and(
    type('unknown').describe('The field sort options for rows in the table.'),
  ),
  'PaginationConfiguration?': type(PaginationConfigurationSchema).and(
    type('unknown').describe(
      'The pagination configuration (page size, page number) for the table.',
    ),
  ),
})
  .describe('The sort configuration for a <code>TableVisual</code>.')
  .configure({ ref: 'TableSortConfiguration' })

export type TableSortConfiguration = typeof TableSortConfigurationSchema.infer

export const TableOrientationSchema = type("'VERTICAL' | 'HORIZONTAL'").configure({
  ref: 'TableOrientation',
})

export type TableOrientation = typeof TableOrientationSchema.infer

export const TextWrapSchema = type("'NONE' | 'WRAP'").configure({ ref: 'TextWrap' })

export type TextWrap = typeof TextWrapSchema.infer

export const HorizontalTextAlignmentSchema = type("'LEFT' | 'CENTER' | 'RIGHT' | 'AUTO'").configure(
  { ref: 'HorizontalTextAlignment' },
)

export type HorizontalTextAlignment = typeof HorizontalTextAlignmentSchema.infer

export const VerticalTextAlignmentSchema = type("'TOP' | 'MIDDLE' | 'BOTTOM'").configure({
  ref: 'VerticalTextAlignment',
})

export type VerticalTextAlignment = typeof VerticalTextAlignmentSchema.infer

export const TableFieldHeightSchema = type('number.integer >= 8 & number.integer <= 500').configure(
  { ref: 'TableFieldHeight' },
)

export type TableFieldHeight = typeof TableFieldHeightSchema.infer

export const TableBorderThicknessSchema = type(
  'number.integer >= 1 & number.integer <= 4',
).configure({ ref: 'TableBorderThickness' })

export type TableBorderThickness = typeof TableBorderThicknessSchema.infer

export const TableBorderStyleSchema = type("'NONE' | 'SOLID'").configure({
  ref: 'TableBorderStyle',
})

export type TableBorderStyle = typeof TableBorderStyleSchema.infer

export const TableBorderOptionsSchema = type({
  'Color?': type(HexColorSchema).and(type('unknown').describe('The color of a table border.')),
  'Thickness?': type(TableBorderThicknessSchema).and(
    type('unknown').describe('The thickness of a table border.'),
  ),
  'Style?': type(TableBorderStyleSchema).and(
    type('unknown').describe('The style (none, solid) of a table border.'),
  ),
})
  .describe('The border options for a table border.')
  .configure({ ref: 'TableBorderOptions' })

export type TableBorderOptions = typeof TableBorderOptionsSchema.infer

export const TableSideBorderOptionsSchema = type({
  'InnerVertical?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the inner vertical border.'),
  ),
  'InnerHorizontal?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the inner horizontal border.'),
  ),
  'Left?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the left border.'),
  ),
  'Right?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the right border.'),
  ),
  'Top?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the top border.'),
  ),
  'Bottom?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the bottom border.'),
  ),
})
  .describe('The side border options for a table.')
  .configure({ ref: 'TableSideBorderOptions' })

export type TableSideBorderOptions = typeof TableSideBorderOptionsSchema.infer

export const GlobalTableBorderOptionsSchema = type({
  'UniformBorder?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('Determines the options for uniform border.'),
  ),
  'SideSpecificBorder?': type(TableSideBorderOptionsSchema).and(
    type('unknown').describe('Determines the options for side specific border.'),
  ),
})
  .describe('Determines the border options for a table visual.')
  .configure({ ref: 'GlobalTableBorderOptions' })

export type GlobalTableBorderOptions = typeof GlobalTableBorderOptionsSchema.infer

export const TableCellStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the table cells.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the table cells.'),
  ),
  'TextWrap?': type(TextWrapSchema).and(
    type('unknown').describe('The text wrap (none, wrap) for the table cells.'),
  ),
  'HorizontalTextAlignment?': type(HorizontalTextAlignmentSchema).and(
    type('unknown').describe(
      'The horizontal text alignment (left, center, right, auto) for the table cells.',
    ),
  ),
  'VerticalTextAlignment?': type(VerticalTextAlignmentSchema).and(
    type('unknown').describe(
      'The vertical text alignment (top, middle, bottom) for the table cells.',
    ),
  ),
  'BackgroundColor?': type(HexColorSchema).and(
    type('unknown').describe('The background color for the table cells.'),
  ),
  'Height?': type(TableFieldHeightSchema).and(
    type('unknown').describe('The height color for the table cells.'),
  ),
  'Border?': type(GlobalTableBorderOptionsSchema).and(
    type('unknown').describe('The borders for the table cells.'),
  ),
})
  .describe('The table cell style for a cell in pivot table or table visual.')
  .configure({ ref: 'TableCellStyle' })

export type TableCellStyle = typeof TableCellStyleSchema.infer

export const WidgetStatusSchema = type("'ENABLED' | 'DISABLED'").configure({ ref: 'WidgetStatus' })

export type WidgetStatus = typeof WidgetStatusSchema.infer

export const RowAlternateColorListSchema = type(type(HexColorSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'RowAlternateColorList' })

export type RowAlternateColorList = typeof RowAlternateColorListSchema.infer

export const RowAlternateColorOptionsSchema = type({
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('Determines the widget status.'),
  ),
  'RowAlternateColors?': type(RowAlternateColorListSchema).and(
    type('unknown').describe('Determines the list of row alternate colors.'),
  ),
})
  .describe('Determines the row alternate color options.')
  .configure({ ref: 'RowAlternateColorOptions' })

export type RowAlternateColorOptions = typeof RowAlternateColorOptionsSchema.infer

export const TableOptionsSchema = type({
  'Orientation?': type(TableOrientationSchema).and(
    type('unknown').describe('The orientation (vertical, horizontal) for a table.'),
  ),
  'HeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of a table header.'),
  ),
  'CellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of table cells.'),
  ),
  'RowAlternateColorOptions?': type(RowAlternateColorOptionsSchema).and(
    type('unknown').describe(
      'The row alternate color options (widget status, row alternate colors) for a table.',
    ),
  ),
})
  .describe('The table options for a table visual.')
  .configure({ ref: 'TableOptions' })

export type TableOptions = typeof TableOptionsSchema.infer

export const TableTotalsPlacementSchema = type("'START' | 'END'").configure({
  ref: 'TableTotalsPlacement',
})

export type TableTotalsPlacement = typeof TableTotalsPlacementSchema.infer

export const TableTotalsScrollStatusSchema = type("'PINNED' | 'SCROLLED'").configure({
  ref: 'TableTotalsScrollStatus',
})

export type TableTotalsScrollStatus = typeof TableTotalsScrollStatusSchema.infer

export const TotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the total cells.'),
  ),
  'Placement?': type(TableTotalsPlacementSchema).and(
    type('unknown').describe('The placement (start, end) for the total cells.'),
  ),
  'ScrollStatus?': type(TableTotalsScrollStatusSchema).and(
    type('unknown').describe('The scroll status (pinned, scrolled) for the total cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the total cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('Cell styling options for the total cells.'),
  ),
})
  .describe('The total options for a table visual.')
  .configure({ ref: 'TotalOptions' })

export type TotalOptions = typeof TotalOptionsSchema.infer

export const PixelLengthSchema = type('string')
  .describe('String based length that is composed of value and unit in px')
  .configure({ ref: 'PixelLength' })

export type PixelLength = typeof PixelLengthSchema.infer

export const CustomLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'CustomLabel' })

export type CustomLabel = typeof CustomLabelSchema.infer

export const URLTargetConfigurationSchema = type("'NEW_TAB' | 'NEW_WINDOW' | 'SAME_TAB'").configure(
  { ref: 'URLTargetConfiguration' },
)

export type URLTargetConfiguration = typeof URLTargetConfigurationSchema.infer

export const TableFieldCustomTextContentSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The string value of the custom text content for the table URL link content.',
    ),
  ),
  FontConfiguration: type(FontConfigurationSchema).and(
    type('unknown').describe(
      'The font configuration of the custom text content for the table URL link content.',
    ),
  ),
})
  .describe(
    'The custom text content (value, font configuration) for the table link content configuration.',
  )
  .configure({ ref: 'TableFieldCustomTextContent' })

export type TableFieldCustomTextContent = typeof TableFieldCustomTextContentSchema.infer

export const TableFieldIconSetTypeSchema = type("'LINK'").configure({
  ref: 'TableFieldIconSetType',
})

export type TableFieldIconSetType = typeof TableFieldIconSetTypeSchema.infer

export const TableFieldCustomIconContentSchema = type({
  'Icon?': type(TableFieldIconSetTypeSchema).and(
    type('unknown').describe(
      'The icon set type (link) of the custom icon content for table URL link content.',
    ),
  ),
})
  .describe('The custom icon content for the table link content configuration.')
  .configure({ ref: 'TableFieldCustomIconContent' })

export type TableFieldCustomIconContent = typeof TableFieldCustomIconContentSchema.infer

export const TableFieldLinkContentConfigurationSchema = type({
  'CustomTextContent?': type(TableFieldCustomTextContentSchema).and(
    type('unknown').describe(
      'The custom text content (value, font configuration) for the table link content configuration.',
    ),
  ),
  'CustomIconContent?': type(TableFieldCustomIconContentSchema).and(
    type('unknown').describe('The custom icon content for the table link content configuration.'),
  ),
})
  .describe('The URL content (text, icon) for the table link configuration.')
  .configure({ ref: 'TableFieldLinkContentConfiguration' })

export type TableFieldLinkContentConfiguration =
  typeof TableFieldLinkContentConfigurationSchema.infer

export const TableFieldLinkConfigurationSchema = type({
  Target: type(URLTargetConfigurationSchema).and(
    type('unknown').describe(
      'The URL target (new tab, new window, same tab) for the table link configuration.',
    ),
  ),
  Content: type(TableFieldLinkContentConfigurationSchema).and(
    type('unknown').describe('The URL content (text, icon) for the table link configuration.'),
  ),
})
  .describe('The link configuration of a table field URL.')
  .configure({ ref: 'TableFieldLinkConfiguration' })

export type TableFieldLinkConfiguration = typeof TableFieldLinkConfigurationSchema.infer

export const TableCellImageScalingConfigurationSchema = type(
  "'FIT_TO_CELL_HEIGHT' | 'FIT_TO_CELL_WIDTH' | 'DO_NOT_SCALE'",
).configure({ ref: 'TableCellImageScalingConfiguration' })

export type TableCellImageScalingConfiguration =
  typeof TableCellImageScalingConfigurationSchema.infer

export const TableCellImageSizingConfigurationSchema = type({
  'TableCellImageScalingConfiguration?': type(TableCellImageScalingConfigurationSchema).and(
    type('unknown').describe(
      'The cell scaling configuration of the sizing options for the table image configuration.',
    ),
  ),
})
  .describe('The sizing options for the table image configuration.')
  .configure({ ref: 'TableCellImageSizingConfiguration' })

export type TableCellImageSizingConfiguration = typeof TableCellImageSizingConfigurationSchema.infer

export const TableFieldImageConfigurationSchema = type({
  'SizingOptions?': type(TableCellImageSizingConfigurationSchema).and(
    type('unknown').describe('The sizing options for the table image configuration.'),
  ),
})
  .describe('The image configuration of a table field URL.')
  .configure({ ref: 'TableFieldImageConfiguration' })

export type TableFieldImageConfiguration = typeof TableFieldImageConfigurationSchema.infer

export const TableFieldURLConfigurationSchema = type({
  'LinkConfiguration?': type(TableFieldLinkConfigurationSchema).and(
    type('unknown').describe('The link configuration of a table field URL.'),
  ),
  'ImageConfiguration?': type(TableFieldImageConfigurationSchema).and(
    type('unknown').describe('The image configuration of a table field URL.'),
  ),
})
  .describe('The URL configuration for a table field.')
  .configure({ ref: 'TableFieldURLConfiguration' })

export type TableFieldURLConfiguration = typeof TableFieldURLConfigurationSchema.infer

export const TableFieldOptionSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The field ID for a table field.')),
  'Width?': type(PixelLengthSchema).and(type('unknown').describe('The width for a table field.')),
  'CustomLabel?': type(CustomLabelSchema).and(
    type('unknown').describe('The custom label for a table field.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of a table field.'),
  ),
  'URLStyling?': type(TableFieldURLConfigurationSchema).and(
    type('unknown').describe('The URL configuration for a table field.'),
  ),
})
  .describe('The options for a table field.')
  .configure({ ref: 'TableFieldOption' })

export type TableFieldOption = typeof TableFieldOptionSchema.infer

export const TableFieldOptionListSchema = type(type(TableFieldOptionSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TableFieldOptionList' })

export type TableFieldOptionList = typeof TableFieldOptionListSchema.infer

export const FieldOrderListSchema = type(type(FieldIdSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'FieldOrderList' })

export type FieldOrderList = typeof FieldOrderListSchema.infer

export const TableFieldOptionsSchema = type({
  'SelectedFieldOptions?': type(TableFieldOptionListSchema).and(
    type('unknown').describe('The selected field options for the table field options.'),
  ),
  'Order?': type(FieldOrderListSchema).and(
    type('unknown').describe('The order of field IDs of the field options for a table visual.'),
  ),
})
  .describe('The field options for a table visual.')
  .configure({ ref: 'TableFieldOptions' })

export type TableFieldOptions = typeof TableFieldOptionsSchema.infer

export const TablePaginatedReportOptionsSchema = type({
  'VerticalOverflowVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of printing table overflow across pages.'),
  ),
  'OverflowColumnHeaderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of repeating header rows on each page.'),
  ),
})
  .describe('The paginated report options for a table visual.')
  .configure({ ref: 'TablePaginatedReportOptions' })

export type TablePaginatedReportOptions = typeof TablePaginatedReportOptionsSchema.infer

export const DataBarsOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID for the data bars options.'),
  ),
  'PositiveColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the positive data bar.'),
  ),
  'NegativeColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the negative data bar.'),
  ),
})
  .describe('The options for data bars.')
  .configure({ ref: 'DataBarsOptions' })

export type DataBarsOptions = typeof DataBarsOptionsSchema.infer

export const TableInlineVisualizationSchema = type({
  'DataBars?': type(DataBarsOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the inline visualization of the data bars within a chart.',
    ),
  ),
})
  .describe('The inline visualization of a specific type to display within a chart.')
  .configure({ ref: 'TableInlineVisualization' })

export type TableInlineVisualization = typeof TableInlineVisualizationSchema.infer

export const TableInlineVisualizationListSchema = type(type(TableInlineVisualizationSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'TableInlineVisualizationList' })

export type TableInlineVisualizationList = typeof TableInlineVisualizationListSchema.infer

export const TableConfigurationSchema = type({
  'FieldWells?': type(TableFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(TableSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration for a <code>TableVisual</code>.'),
  ),
  'TableOptions?': type(TableOptionsSchema).and(
    type('unknown').describe('The table options for a table visual.'),
  ),
  'TotalOptions?': type(TotalOptionsSchema).and(
    type('unknown').describe('The total options for a table visual.'),
  ),
  'FieldOptions?': type(TableFieldOptionsSchema).and(
    type('unknown').describe('The field options for a table visual.'),
  ),
  'PaginatedReportOptions?': type(TablePaginatedReportOptionsSchema).and(
    type('unknown').describe('The paginated report options for a table visual.'),
  ),
  'TableInlineVisualizations?': type(TableInlineVisualizationListSchema).and(
    type('unknown').describe('A collection of inline visualizations to display within a chart.'),
  ),
})
  .describe('The configuration for a <code>TableVisual</code>.')
  .configure({ ref: 'TableConfiguration' })

export type TableConfiguration = typeof TableConfigurationSchema.infer

export const ConditionalFormattingSolidColorSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for solid color.',
    ),
  ),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color.')),
})
  .describe('Formatting configuration for solid color.')
  .configure({ ref: 'ConditionalFormattingSolidColor' })

export type ConditionalFormattingSolidColor = typeof ConditionalFormattingSolidColorSchema.infer

export const GradientStopSchema = type({
  GradientOffset: type(DoubleSchema).and(
    type('unknown').describe('Determines gradient offset value.'),
  ),
  'DataValue?': type(DoubleSchema).and(type('unknown').describe('Determines the data value.')),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color.')),
})
  .describe('Determines the gradient stop configuration.')
  .configure({ ref: 'GradientStop' })

export type GradientStop = typeof GradientStopSchema.infer

export const GradientStopListSchema = type(type(GradientStopSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'GradientStopList' })

export type GradientStopList = typeof GradientStopListSchema.infer

export const GradientColorSchema = type({
  'Stops?': type(GradientStopListSchema).and(
    type('unknown').describe('The list of gradient color stops.'),
  ),
})
  .describe('Determines the gradient color settings.')
  .configure({ ref: 'GradientColor' })

export type GradientColor = typeof GradientColorSchema.infer

export const ConditionalFormattingGradientColorSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for gradient color.',
    ),
  ),
  Color: type(GradientColorSchema).and(type('unknown').describe('Determines the color.')),
})
  .describe('Formatting configuration for gradient color.')
  .configure({ ref: 'ConditionalFormattingGradientColor' })

export type ConditionalFormattingGradientColor =
  typeof ConditionalFormattingGradientColorSchema.infer

export const ConditionalFormattingColorSchema = type({
  'Solid?': type(ConditionalFormattingSolidColorSchema).and(
    type('unknown').describe('Formatting configuration for solid color.'),
  ),
  'Gradient?': type(ConditionalFormattingGradientColorSchema).and(
    type('unknown').describe('Formatting configuration for gradient color.'),
  ),
})
  .describe('The formatting configuration for the color.')
  .configure({ ref: 'ConditionalFormattingColor' })

export type ConditionalFormattingColor = typeof ConditionalFormattingColorSchema.infer

export const ConditionalFormattingIconSetTypeSchema = type(
  "'PLUS_MINUS' | 'CHECK_X' | 'THREE_COLOR_ARROW' | 'THREE_GRAY_ARROW' | 'CARET_UP_MINUS_DOWN' | 'THREE_SHAPE' | 'THREE_CIRCLE' | 'FLAGS' | 'BARS' | 'FOUR_COLOR_ARROW' | 'FOUR_GRAY_ARROW'",
).configure({ ref: 'ConditionalFormattingIconSetType' })

export type ConditionalFormattingIconSetType = typeof ConditionalFormattingIconSetTypeSchema.infer

export const ConditionalFormattingIconSetSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for the icon set.',
    ),
  ),
  'IconSetType?': type(ConditionalFormattingIconSetTypeSchema).and(
    type('unknown').describe('Determines the icon set type.'),
  ),
})
  .describe('Formatting configuration for icon set.')
  .configure({ ref: 'ConditionalFormattingIconSet' })

export type ConditionalFormattingIconSet = typeof ConditionalFormattingIconSetSchema.infer

export const IconSchema = type
  .enumerated(
    'CARET_UP',
    'CARET_DOWN',
    'PLUS',
    'MINUS',
    'ARROW_UP',
    'ARROW_DOWN',
    'ARROW_LEFT',
    'ARROW_UP_LEFT',
    'ARROW_DOWN_LEFT',
    'ARROW_RIGHT',
    'ARROW_UP_RIGHT',
    'ARROW_DOWN_RIGHT',
    'FACE_UP',
    'FACE_DOWN',
    'FACE_FLAT',
    'ONE_BAR',
    'TWO_BAR',
    'THREE_BAR',
    'CIRCLE',
    'TRIANGLE',
    'SQUARE',
    'FLAG',
    'THUMBS_UP',
    'THUMBS_DOWN',
    'CHECKMARK',
    'X',
  )
  .configure({ ref: 'Icon' })

export type Icon = typeof IconSchema.infer

export const UnicodeIconSchema = type('string')
  .and(/^[^\u0000-\u00FF]$/)
  .configure({ ref: 'UnicodeIcon' })

export type UnicodeIcon = typeof UnicodeIconSchema.infer

export const ConditionalFormattingCustomIconOptionsSchema = type({
  'Icon?': type(IconSchema).and(type('unknown').describe('Determines the type of icon.')),
  'UnicodeIcon?': type(UnicodeIconSchema).and(
    type('unknown').describe('Determines the Unicode icon type.'),
  ),
})
  .describe('Custom icon options for an icon set.')
  .configure({ ref: 'ConditionalFormattingCustomIconOptions' })

export type ConditionalFormattingCustomIconOptions =
  typeof ConditionalFormattingCustomIconOptionsSchema.infer

export const ConditionalFormattingIconDisplayOptionSchema = type("'ICON_ONLY'").configure({
  ref: 'ConditionalFormattingIconDisplayOption',
})

export type ConditionalFormattingIconDisplayOption =
  typeof ConditionalFormattingIconDisplayOptionSchema.infer

export const ConditionalFormattingIconDisplayConfigurationSchema = type({
  'IconDisplayOption?': type(ConditionalFormattingIconDisplayOptionSchema).and(
    type('unknown').describe('Determines the icon display configuration.'),
  ),
})
  .describe('Determines the icon display configuration.')
  .configure({ ref: 'ConditionalFormattingIconDisplayConfiguration' })

export type ConditionalFormattingIconDisplayConfiguration =
  typeof ConditionalFormattingIconDisplayConfigurationSchema.infer

export const ConditionalFormattingCustomIconConditionSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression that determines the condition of the icon set.'),
  ),
  IconOptions: type(ConditionalFormattingCustomIconOptionsSchema).and(
    type('unknown').describe('Custom icon options for an icon set.'),
  ),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color of the icon.')),
  'DisplayConfiguration?': type(ConditionalFormattingIconDisplayConfigurationSchema).and(
    type('unknown').describe('Determines the icon display configuration.'),
  ),
})
  .describe('Determines the custom condition for an icon set.')
  .configure({ ref: 'ConditionalFormattingCustomIconCondition' })

export type ConditionalFormattingCustomIconCondition =
  typeof ConditionalFormattingCustomIconConditionSchema.infer

export const ConditionalFormattingIconSchema = type({
  'IconSet?': type(ConditionalFormattingIconSetSchema).and(
    type('unknown').describe('Formatting configuration for icon set.'),
  ),
  'CustomCondition?': type(ConditionalFormattingCustomIconConditionSchema).and(
    type('unknown').describe('Determines the custom condition for an icon set.'),
  ),
})
  .describe('The formatting configuration for the icon.')
  .configure({ ref: 'ConditionalFormattingIcon' })

export type ConditionalFormattingIcon = typeof ConditionalFormattingIconSchema.infer

export const TextConditionalFormatSchema = type({
  'BackgroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting for the text background color.'),
  ),
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting for the text color.'),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe('The conditional formatting for the icon.'),
  ),
})
  .describe('The conditional formatting for the text.')
  .configure({ ref: 'TextConditionalFormat' })

export type TextConditionalFormat = typeof TextConditionalFormatSchema.infer

export const TableCellConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the cell for conditional formatting.'),
  ),
  'TextFormat?': type(TextConditionalFormatSchema).and(
    type('unknown').describe('The text format of the cell for conditional formatting.'),
  ),
})
  .describe('The cell conditional formatting option for a table.')
  .configure({ ref: 'TableCellConditionalFormatting' })

export type TableCellConditionalFormatting = typeof TableCellConditionalFormattingSchema.infer

export const TableRowConditionalFormattingSchema = type({
  'BackgroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting color (solid, gradient) of the background for a table row.',
    ),
  ),
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting color (solid, gradient) of the text for a table row.',
    ),
  ),
})
  .describe('The conditional formatting of a table row.')
  .configure({ ref: 'TableRowConditionalFormatting' })

export type TableRowConditionalFormatting = typeof TableRowConditionalFormattingSchema.infer

export const TableConditionalFormattingOptionSchema = type({
  'Cell?': type(TableCellConditionalFormattingSchema).and(
    type('unknown').describe('The cell conditional formatting option for a table.'),
  ),
  'Row?': type(TableRowConditionalFormattingSchema).and(
    type('unknown').describe('The row conditional formatting option for a table.'),
  ),
})
  .describe('Conditional formatting options for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'TableConditionalFormattingOption' })

export type TableConditionalFormattingOption = typeof TableConditionalFormattingOptionSchema.infer

export const TableConditionalFormattingOptionListSchema = type(
  type(TableConditionalFormattingOptionSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TableConditionalFormattingOptionList' })

export type TableConditionalFormattingOptionList =
  typeof TableConditionalFormattingOptionListSchema.infer

export const TableConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(TableConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options for a <code>PivotTableVisual</code>.'),
  ),
})
  .describe('The conditional formatting for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'TableConditionalFormatting' })

export type TableConditionalFormatting = typeof TableConditionalFormattingSchema.infer

export const VisualCustomActionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'VisualCustomActionName' })

export type VisualCustomActionName = typeof VisualCustomActionNameSchema.infer

export const VisualCustomActionTriggerSchema = type(
  "'DATA_POINT_CLICK' | 'DATA_POINT_MENU'",
).configure({ ref: 'VisualCustomActionTrigger' })

export type VisualCustomActionTrigger = typeof VisualCustomActionTriggerSchema.infer

export const SelectedFieldListSchema = type(type(FieldIdSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'SelectedFieldList' })

export type SelectedFieldList = typeof SelectedFieldListSchema.infer

export const SelectedFieldOptionsSchema = type("'ALL_FIELDS'").configure({
  ref: 'SelectedFieldOptions',
})

export type SelectedFieldOptions = typeof SelectedFieldOptionsSchema.infer

export const FilterOperationSelectedFieldsConfigurationSchema = type({
  'SelectedFields?': type(SelectedFieldListSchema).and(
    type('unknown').describe(
      'Chooses the fields that are filtered in <code>CustomActionFilterOperation</code>.',
    ),
  ),
  'SelectedFieldOptions?': type(SelectedFieldOptionsSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the options that choose which fields are filtered in the <code>CustomActionFilterOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_FIELDS</code>: Applies the filter operation to all fields.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FilterOperationSelectedFieldsConfiguration' })

export type FilterOperationSelectedFieldsConfiguration =
  typeof FilterOperationSelectedFieldsConfigurationSchema.infer

export const TargetVisualListSchema = type(type(ShortRestrictiveResourceIdSchema).array())
  .and(type('1 <= unknown[] <= 30'))
  .configure({ ref: 'TargetVisualList' })

export type TargetVisualList = typeof TargetVisualListSchema.infer

export const TargetVisualOptionsSchema = type("'ALL_VISUALS'").configure({
  ref: 'TargetVisualOptions',
})

export type TargetVisualOptions = typeof TargetVisualOptionsSchema.infer

export const SameSheetTargetVisualConfigurationSchema = type({
  'TargetVisuals?': type(TargetVisualListSchema).and(
    type('unknown').describe(
      'A list of the target visual IDs that are located in the same sheet of the analysis.',
    ),
  ),
  'TargetVisualOptions?': type(TargetVisualOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that choose the target visual in the same sheet.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_VISUALS</code>: Applies the filter operation to all visuals in the same sheet.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'SameSheetTargetVisualConfiguration' })

export type SameSheetTargetVisualConfiguration =
  typeof SameSheetTargetVisualConfigurationSchema.infer

export const FilterOperationTargetVisualsConfigurationSchema = type({
  'SameSheetTargetVisualConfiguration?': type(SameSheetTargetVisualConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the same-sheet target visuals that you want to be filtered.',
    ),
  ),
})
  .describe(
    '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FilterOperationTargetVisualsConfiguration' })

export type FilterOperationTargetVisualsConfiguration =
  typeof FilterOperationTargetVisualsConfigurationSchema.infer

export const CustomActionFilterOperationSchema = type({
  SelectedFieldsConfiguration: type(FilterOperationSelectedFieldsConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the fields to be filtered.'),
  ),
  TargetVisualsConfiguration: type(FilterOperationTargetVisualsConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the target visuals to be filtered.'),
  ),
})
  .describe('The filter operation that filters data included in a visual or in an entire sheet.')
  .configure({ ref: 'CustomActionFilterOperation' })

export type CustomActionFilterOperation = typeof CustomActionFilterOperationSchema.infer

export const LocalNavigationConfigurationSchema = type({
  TargetSheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The sheet that is targeted for navigation in the same analysis.'),
  ),
})
  .describe('The navigation configuration for <code>CustomActionNavigationOperation</code>.')
  .configure({ ref: 'LocalNavigationConfiguration' })

export type LocalNavigationConfiguration = typeof LocalNavigationConfigurationSchema.infer

export const CustomActionNavigationOperationSchema = type({
  'LocalNavigationConfiguration?': type(LocalNavigationConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the navigation target.'),
  ),
})
  .describe(
    '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'CustomActionNavigationOperation' })

export type CustomActionNavigationOperation = typeof CustomActionNavigationOperationSchema.infer

export const URLOperationTemplateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'URLOperationTemplate' })

export type URLOperationTemplate = typeof URLOperationTemplateSchema.infer

export const CustomActionURLOperationSchema = type({
  URLTemplate: type(URLOperationTemplateSchema).and(
    type('unknown').describe('THe URL link of the <code>CustomActionURLOperation</code>.'),
  ),
  URLTarget: type(URLTargetConfigurationSchema).and(
    type('unknown').describe(
      '<p>The target of the <code>CustomActionURLOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>NEW_TAB</code>: Opens the target URL in a new browser tab.</p> </li> <li> <p> <code>NEW_WINDOW</code>: Opens the target URL in a new browser window.</p> </li> <li> <p> <code>SAME_TAB</code>: Opens the target URL in the same browser tab.</p> </li> </ul>',
    ),
  ),
})
  .describe('The URL operation that opens a link to another webpage.')
  .configure({ ref: 'CustomActionURLOperation' })

export type CustomActionURLOperation = typeof CustomActionURLOperationSchema.infer

export const BooleanObjectSchema = type('boolean').configure({ ref: 'BooleanObject' })

export type BooleanObject = typeof BooleanObjectSchema.infer

export const SensitiveStringObjectSchema = type('string').configure({
  ref: 'SensitiveStringObject',
})

export type SensitiveStringObject = typeof SensitiveStringObjectSchema.infer

export const StringDefaultValueListSchema = type(type(SensitiveStringObjectSchema).array())
  .and(type('unknown[] <= 50000'))
  .configure({ ref: 'StringDefaultValueList' })

export type StringDefaultValueList = typeof StringDefaultValueListSchema.infer

export const SensitiveLongObjectSchema = type('number.integer').configure({
  ref: 'SensitiveLongObject',
})

export type SensitiveLongObject = typeof SensitiveLongObjectSchema.infer

export const IntegerDefaultValueListSchema = type(type(SensitiveLongObjectSchema).array())
  .and(type('unknown[] <= 50000'))
  .configure({ ref: 'IntegerDefaultValueList' })

export type IntegerDefaultValueList = typeof IntegerDefaultValueListSchema.infer

export const SensitiveDoubleObjectSchema = type('number').configure({
  ref: 'SensitiveDoubleObject',
})

export type SensitiveDoubleObject = typeof SensitiveDoubleObjectSchema.infer

export const DecimalDefaultValueListSchema = type(type(SensitiveDoubleObjectSchema).array())
  .and(type('unknown[] <= 50000'))
  .configure({ ref: 'DecimalDefaultValueList' })

export type DecimalDefaultValueList = typeof DecimalDefaultValueListSchema.infer

export const DateTimeDefaultValueListSchema = type(type(SensitiveTimestampSchema).array())
  .and(type('unknown[] <= 50000'))
  .configure({ ref: 'DateTimeDefaultValueList' })

export type DateTimeDefaultValueList = typeof DateTimeDefaultValueListSchema.infer

export const CustomParameterValuesSchema = type({
  'StringValues?': type(StringDefaultValueListSchema).and(
    type('unknown').describe('A list of string-type parameter values.'),
  ),
  'IntegerValues?': type(IntegerDefaultValueListSchema).and(
    type('unknown').describe('A list of integer-type parameter values.'),
  ),
  'DecimalValues?': type(DecimalDefaultValueListSchema).and(
    type('unknown').describe('A list of decimal-type parameter values.'),
  ),
  'DateTimeValues?': type(DateTimeDefaultValueListSchema).and(
    type('unknown').describe('A list of datetime-type parameter values.'),
  ),
})
  .describe(
    '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'CustomParameterValues' })

export type CustomParameterValues = typeof CustomParameterValuesSchema.infer

export const CustomValuesConfigurationSchema = type({
  'IncludeNullValue?': type(BooleanObjectSchema).and(
    type('unknown').describe('Includes the null value in custom action parameter values.'),
  ),
  CustomValues: CustomParameterValuesSchema,
})
  .describe(
    'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
  )
  .configure({ ref: 'CustomValuesConfiguration' })

export type CustomValuesConfiguration = typeof CustomValuesConfigurationSchema.infer

export const SelectAllValueOptionsSchema = type("'ALL_VALUES'").configure({
  ref: 'SelectAllValueOptions',
})

export type SelectAllValueOptions = typeof SelectAllValueOptionsSchema.infer

export const DestinationParameterValueConfigurationSchema = type({
  'CustomValuesConfiguration?': type(CustomValuesConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of custom values for destination parameter in <code>DestinationParameterValueConfiguration</code>.',
    ),
  ),
  'SelectAllValueOptions?': type(SelectAllValueOptionsSchema).and(
    type('unknown').describe('The configuration that selects all options.'),
  ),
  'SourceParameterName?': type(StringSchema).and(
    type('unknown').describe('The source parameter name of the destination parameter.'),
  ),
  'SourceField?': type(FieldIdSchema).and(
    type('unknown').describe('The source field ID of the destination parameter.'),
  ),
})
  .describe(
    '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'DestinationParameterValueConfiguration' })

export type DestinationParameterValueConfiguration =
  typeof DestinationParameterValueConfigurationSchema.infer

export const SetParameterValueConfigurationSchema = type({
  DestinationParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The destination parameter name of the <code>SetParameterValueConfiguration</code>.',
    ),
  ),
  Value: DestinationParameterValueConfigurationSchema,
})
  .describe('The configuration of adding parameters in action.')
  .configure({ ref: 'SetParameterValueConfiguration' })

export type SetParameterValueConfiguration = typeof SetParameterValueConfigurationSchema.infer

export const SetParameterValueConfigurationListSchema = type(
  type(SetParameterValueConfigurationSchema).array(),
)
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'SetParameterValueConfigurationList' })

export type SetParameterValueConfigurationList =
  typeof SetParameterValueConfigurationListSchema.infer

export const CustomActionSetParametersOperationSchema = type({
  ParameterValueConfigurations: type(SetParameterValueConfigurationListSchema).and(
    type('unknown').describe('The parameter that determines the value configuration.'),
  ),
})
  .describe('The set parameter operation that sets parameters in custom action.')
  .configure({ ref: 'CustomActionSetParametersOperation' })

export type CustomActionSetParametersOperation =
  typeof CustomActionSetParametersOperationSchema.infer

export const VisualCustomActionOperationSchema = type({
  'FilterOperation?': type(CustomActionFilterOperationSchema).and(
    type('unknown').describe(
      'The filter operation that filters data included in a visual or in an entire sheet.',
    ),
  ),
  'NavigationOperation?': type(CustomActionNavigationOperationSchema).and(
    type('unknown').describe(
      'The navigation operation that navigates between different sheets in the same analysis.',
    ),
  ),
  'URLOperation?': type(CustomActionURLOperationSchema).and(
    type('unknown').describe('The URL operation that opens a link to another webpage.'),
  ),
  'SetParametersOperation?': type(CustomActionSetParametersOperationSchema).and(
    type('unknown').describe('The set parameter operation that sets parameters in custom action.'),
  ),
})
  .describe(
    '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'VisualCustomActionOperation' })

export type VisualCustomActionOperation = typeof VisualCustomActionOperationSchema.infer

export const VisualCustomActionOperationListSchema = type(
  type(VisualCustomActionOperationSchema).array(),
)
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'VisualCustomActionOperationList' })

export type VisualCustomActionOperationList = typeof VisualCustomActionOperationListSchema.infer

export const VisualCustomActionSchema = type({
  CustomActionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>VisualCustomAction</code>.'),
  ),
  Name: type(VisualCustomActionNameSchema).and(
    type('unknown').describe('The name of the <code>VisualCustomAction</code>.'),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('The status of the <code>VisualCustomAction</code>.'),
  ),
  Trigger: type(VisualCustomActionTriggerSchema).and(
    type('unknown').describe(
      '<p>The trigger of the <code>VisualCustomAction</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DATA_POINT_CLICK</code>: Initiates a custom action by a left pointer click on a data point.</p> </li> <li> <p> <code>DATA_POINT_MENU</code>: Initiates a custom action by right pointer click from the menu.</p> </li> </ul>',
    ),
  ),
  ActionOperations: type(VisualCustomActionOperationListSchema).and(
    type('unknown').describe(
      '<p>A list of <code>VisualCustomActionOperations</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
    ),
  ),
})
  .describe('A custom action defined on a visual.')
  .configure({ ref: 'VisualCustomAction' })

export type VisualCustomAction = typeof VisualCustomActionSchema.infer

export const VisualCustomActionListSchema = type(type(VisualCustomActionSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'VisualCustomActionList' })

export type VisualCustomActionList = typeof VisualCustomActionListSchema.infer

export const TableVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(TableConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(TableConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for a <code>PivotTableVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'TableVisual' })

export type TableVisual = typeof TableVisualSchema.infer

export const PivotTableDimensionListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 40'))
  .configure({ ref: 'PivotTableDimensionList' })

export type PivotTableDimensionList = typeof PivotTableDimensionListSchema.infer

export const PivotMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 40'))
  .configure({ ref: 'PivotMeasureFieldList' })

export type PivotMeasureFieldList = typeof PivotMeasureFieldListSchema.infer

export const PivotTableAggregatedFieldWellsSchema = type({
  'Rows?': type(PivotTableDimensionListSchema).and(
    type('unknown').describe(
      'The rows field well for a pivot table. Values are grouped by rows fields.',
    ),
  ),
  'Columns?': type(PivotTableDimensionListSchema).and(
    type('unknown').describe(
      'The columns field well for a pivot table. Values are grouped by columns fields.',
    ),
  ),
  'Values?': type(PivotMeasureFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are aggregated based on rows and columns fields.',
    ),
  ),
})
  .describe('The aggregated field well for the pivot table.')
  .configure({ ref: 'PivotTableAggregatedFieldWells' })

export type PivotTableAggregatedFieldWells = typeof PivotTableAggregatedFieldWellsSchema.infer

export const PivotTableFieldWellsSchema = type({
  'PivotTableAggregatedFieldWells?': type(PivotTableAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for the pivot table.'),
  ),
})
  .describe(
    '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'PivotTableFieldWells' })

export type PivotTableFieldWells = typeof PivotTableFieldWellsSchema.infer

export const FieldValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'FieldValue' })

export type FieldValue = typeof FieldValueSchema.infer

export const DataPathValueSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the field that needs to be sorted.'),
  ),
  FieldValue: type(FieldValueSchema).and(
    type('unknown').describe('The actual value of the field that needs to be sorted.'),
  ),
})
  .describe('The data path that needs to be sorted.')
  .configure({ ref: 'DataPathValue' })

export type DataPathValue = typeof DataPathValueSchema.infer

export const DataPathValueListSchema = type(type(DataPathValueSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'DataPathValueList' })

export type DataPathValueList = typeof DataPathValueListSchema.infer

export const DataPathSortSchema = type({
  Direction: type(SortDirectionSchema).and(
    type('unknown').describe('Determines the sort direction.'),
  ),
  SortPaths: type(DataPathValueListSchema).and(
    type('unknown').describe('The list of data paths that need to be sorted.'),
  ),
})
  .describe('Allows data paths to be sorted by a specific data value.')
  .configure({ ref: 'DataPathSort' })

export type DataPathSort = typeof DataPathSortSchema.infer

export const PivotTableSortBySchema = type({
  'Field?': type(FieldSortSchema).and(
    type('unknown').describe(
      'The field sort (field id, direction) for the pivot table sort by options.',
    ),
  ),
  'Column?': type(ColumnSortSchema).and(
    type('unknown').describe(
      'The column sort (field id, direction) for the pivot table sort by options.',
    ),
  ),
  'DataPath?': type(DataPathSortSchema).and(
    type('unknown').describe(
      'The data path sort (data path value, direction) for the pivot table sort by options.',
    ),
  ),
})
  .describe('The sort by field for the field sort options.')
  .configure({ ref: 'PivotTableSortBy' })

export type PivotTableSortBy = typeof PivotTableSortBySchema.infer

export const PivotFieldSortOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID for the field sort options.'),
  ),
  SortBy: type(PivotTableSortBySchema).and(
    type('unknown').describe('The sort by field for the field sort options.'),
  ),
})
  .describe('The field sort options for a pivot table sort configuration.')
  .configure({ ref: 'PivotFieldSortOptions' })

export type PivotFieldSortOptions = typeof PivotFieldSortOptionsSchema.infer

export const PivotFieldSortOptionsListSchema = type(type(PivotFieldSortOptionsSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'PivotFieldSortOptionsList' })

export type PivotFieldSortOptionsList = typeof PivotFieldSortOptionsListSchema.infer

export const PivotTableSortConfigurationSchema = type({
  'FieldSortOptions?': type(PivotFieldSortOptionsListSchema).and(
    type('unknown').describe('The field sort options for a pivot table sort configuration.'),
  ),
})
  .describe('The sort configuration for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'PivotTableSortConfiguration' })

export type PivotTableSortConfiguration = typeof PivotTableSortConfigurationSchema.infer

export const PivotTableMetricPlacementSchema = type("'ROW' | 'COLUMN'").configure({
  ref: 'PivotTableMetricPlacement',
})

export type PivotTableMetricPlacement = typeof PivotTableMetricPlacementSchema.infer

export const PivotTableOptionsSchema = type({
  'MetricPlacement?': type(PivotTableMetricPlacementSchema).and(
    type('unknown').describe('The metric placement (row, column) options.'),
  ),
  'SingleMetricVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the single metric options.'),
  ),
  'ColumnNamesVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the column names.'),
  ),
  'ToggleButtonsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the pivot table.'),
  ),
  'ColumnHeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of the column header.'),
  ),
  'RowHeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of the row headers.'),
  ),
  'CellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of cells.'),
  ),
  'RowFieldNamesStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of row field names.'),
  ),
  'RowAlternateColorOptions?': type(RowAlternateColorOptionsSchema).and(
    type('unknown').describe(
      'The row alternate color options (widget status, row alternate colors).',
    ),
  ),
  'CollapsedRowDimensionsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "The visibility setting of a pivot table's collapsed row dimension fields. If the value of this structure is <code>HIDDEN</code>, all collapsed columns in a pivot table are automatically hidden. The default value is <code>VISIBLE</code>.",
    ),
  ),
})
  .describe('The table options for a pivot table visual.')
  .configure({ ref: 'PivotTableOptions' })

export type PivotTableOptions = typeof PivotTableOptionsSchema.infer

export const PivotTableSubtotalLevelSchema = type("'ALL' | 'CUSTOM' | 'LAST'").configure({
  ref: 'PivotTableSubtotalLevel',
})

export type PivotTableSubtotalLevel = typeof PivotTableSubtotalLevelSchema.infer

export const PivotTableFieldSubtotalOptionsSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the subtotal options.'),
  ),
})
  .describe('The optional configuration of subtotals cells.')
  .configure({ ref: 'PivotTableFieldSubtotalOptions' })

export type PivotTableFieldSubtotalOptions = typeof PivotTableFieldSubtotalOptionsSchema.infer

export const PivotTableFieldSubtotalOptionsListSchema = type(
  type(PivotTableFieldSubtotalOptionsSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'PivotTableFieldSubtotalOptionsList' })

export type PivotTableFieldSubtotalOptionsList =
  typeof PivotTableFieldSubtotalOptionsListSchema.infer

export const SubtotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the subtotal cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the subtotal cells.'),
  ),
  'FieldLevel?': type(PivotTableSubtotalLevelSchema).and(
    type('unknown').describe('The field level (all, custom, last) for the subtotal cells.'),
  ),
  'FieldLevelOptions?': type(PivotTableFieldSubtotalOptionsListSchema).and(
    type('unknown').describe('The optional configuration of subtotal cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotal cells.'),
  ),
  'ValueCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotals of value cells.'),
  ),
  'MetricHeaderCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotals of header cells.'),
  ),
})
  .describe('The subtotal options.')
  .configure({ ref: 'SubtotalOptions' })

export type SubtotalOptions = typeof SubtotalOptionsSchema.infer

export const PivotTotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the total cells.'),
  ),
  'Placement?': type(TableTotalsPlacementSchema).and(
    type('unknown').describe('The placement (start, end) for the total cells.'),
  ),
  'ScrollStatus?': type(TableTotalsScrollStatusSchema).and(
    type('unknown').describe('The scroll status (pinned, scrolled) for the total cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the total cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the total cells.'),
  ),
  'ValueCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the totals of value cells.'),
  ),
  'MetricHeaderCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the total of header cells.'),
  ),
})
  .describe('The optional configuration of totals cells in a <code>PivotTableVisual</code>.')
  .configure({ ref: 'PivotTotalOptions' })

export type PivotTotalOptions = typeof PivotTotalOptionsSchema.infer

export const PivotTableTotalOptionsSchema = type({
  'RowSubtotalOptions?': type(SubtotalOptionsSchema).and(
    type('unknown').describe('The row subtotal options.'),
  ),
  'ColumnSubtotalOptions?': type(SubtotalOptionsSchema).and(
    type('unknown').describe('The column subtotal options.'),
  ),
  'RowTotalOptions?': type(PivotTotalOptionsSchema).and(
    type('unknown').describe('The row total options.'),
  ),
  'ColumnTotalOptions?': type(PivotTotalOptionsSchema).and(
    type('unknown').describe('The column total options.'),
  ),
})
  .describe('The total options for a pivot table visual.')
  .configure({ ref: 'PivotTableTotalOptions' })

export type PivotTableTotalOptions = typeof PivotTableTotalOptionsSchema.infer

export const PivotTableFieldOptionSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the pivot table field.'),
  ),
  'CustomLabel?': type(CustomLabelSchema).and(
    type('unknown').describe('The custom label of the pivot table field.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the pivot table field.'),
  ),
})
  .describe('The selected field options for the pivot table field options.')
  .configure({ ref: 'PivotTableFieldOption' })

export type PivotTableFieldOption = typeof PivotTableFieldOptionSchema.infer

export const PivotTableFieldOptionListSchema = type(type(PivotTableFieldOptionSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'PivotTableFieldOptionList' })

export type PivotTableFieldOptionList = typeof PivotTableFieldOptionListSchema.infer

export const PivotTableDataPathOptionSchema = type({
  DataPathList: type(DataPathValueListSchema).and(
    type('unknown').describe('The list of data path values for the data path options.'),
  ),
  'Width?': type(PixelLengthSchema).and(
    type('unknown').describe('The width of the data path option.'),
  ),
})
  .describe('The data path options for the pivot table field options.')
  .configure({ ref: 'PivotTableDataPathOption' })

export type PivotTableDataPathOption = typeof PivotTableDataPathOptionSchema.infer

export const PivotTableDataPathOptionListSchema = type(type(PivotTableDataPathOptionSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'PivotTableDataPathOptionList' })

export type PivotTableDataPathOptionList = typeof PivotTableDataPathOptionListSchema.infer

export const PivotTableFieldOptionsSchema = type({
  'SelectedFieldOptions?': type(PivotTableFieldOptionListSchema).and(
    type('unknown').describe('The selected field options for the pivot table field options.'),
  ),
  'DataPathOptions?': type(PivotTableDataPathOptionListSchema).and(
    type('unknown').describe('The data path options for the pivot table field options.'),
  ),
})
  .describe('The field options for a pivot table visual.')
  .configure({ ref: 'PivotTableFieldOptions' })

export type PivotTableFieldOptions = typeof PivotTableFieldOptionsSchema.infer

export const PivotTablePaginatedReportOptionsSchema = type({
  'VerticalOverflowVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the printing table overflow across pages.'),
  ),
  'OverflowColumnHeaderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the repeating header rows on each page.'),
  ),
})
  .describe('The paginated report options for a pivot table visual.')
  .configure({ ref: 'PivotTablePaginatedReportOptions' })

export type PivotTablePaginatedReportOptions = typeof PivotTablePaginatedReportOptionsSchema.infer

export const PivotTableConfigurationSchema = type({
  'FieldWells?': type(PivotTableFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(PivotTableSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration for a <code>PivotTableVisual</code>.'),
  ),
  'TableOptions?': type(PivotTableOptionsSchema).and(
    type('unknown').describe('The table options for a pivot table visual.'),
  ),
  'TotalOptions?': type(PivotTableTotalOptionsSchema).and(
    type('unknown').describe('The total options for a pivot table visual.'),
  ),
  'FieldOptions?': type(PivotTableFieldOptionsSchema).and(
    type('unknown').describe('The field options for a pivot table visual.'),
  ),
  'PaginatedReportOptions?': type(PivotTablePaginatedReportOptionsSchema).and(
    type('unknown').describe('The paginated report options for a pivot table visual.'),
  ),
})
  .describe('The configuration for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'PivotTableConfiguration' })

export type PivotTableConfiguration = typeof PivotTableConfigurationSchema.infer

export const PivotTableConditionalFormattingScopeRoleSchema = type(
  "'FIELD' | 'FIELD_TOTAL' | 'GRAND_TOTAL'",
).configure({ ref: 'PivotTableConditionalFormattingScopeRole' })

export type PivotTableConditionalFormattingScopeRole =
  typeof PivotTableConditionalFormattingScopeRoleSchema.infer

export const PivotTableConditionalFormattingScopeSchema = type({
  'Role?': type(PivotTableConditionalFormattingScopeRoleSchema).and(
    type('unknown').describe(
      'The role (field, field total, grand total) of the cell for conditional formatting.',
    ),
  ),
})
  .describe('The scope of the cell for conditional formatting.')
  .configure({ ref: 'PivotTableConditionalFormattingScope' })

export type PivotTableConditionalFormattingScope =
  typeof PivotTableConditionalFormattingScopeSchema.infer

export const PivotTableCellConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the cell for conditional formatting.'),
  ),
  'TextFormat?': type(TextConditionalFormatSchema).and(
    type('unknown').describe('The text format of the cell for conditional formatting.'),
  ),
  'Scope?': type(PivotTableConditionalFormattingScopeSchema).and(
    type('unknown').describe('The scope of the cell for conditional formatting.'),
  ),
})
  .describe('The cell conditional formatting option for a pivot table.')
  .configure({ ref: 'PivotTableCellConditionalFormatting' })

export type PivotTableCellConditionalFormatting =
  typeof PivotTableCellConditionalFormattingSchema.infer

export const PivotTableConditionalFormattingOptionSchema = type({
  'Cell?': type(PivotTableCellConditionalFormattingSchema).and(
    type('unknown').describe('The cell conditional formatting option for a pivot table.'),
  ),
})
  .describe('Conditional formatting options for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'PivotTableConditionalFormattingOption' })

export type PivotTableConditionalFormattingOption =
  typeof PivotTableConditionalFormattingOptionSchema.infer

export const PivotTableConditionalFormattingOptionListSchema = type(
  type(PivotTableConditionalFormattingOptionSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'PivotTableConditionalFormattingOptionList' })

export type PivotTableConditionalFormattingOptionList =
  typeof PivotTableConditionalFormattingOptionListSchema.infer

export const PivotTableConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(PivotTableConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options for a <code>PivotTableVisual</code>.'),
  ),
})
  .describe('The conditional formatting for a <code>PivotTableVisual</code>.')
  .configure({ ref: 'PivotTableConditionalFormatting' })

export type PivotTableConditionalFormatting = typeof PivotTableConditionalFormattingSchema.infer

export const PivotTableVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(PivotTableConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(PivotTableConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for a <code>PivotTableVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'PivotTableVisual' })

export type PivotTableVisual = typeof PivotTableVisualSchema.infer

export const SmallMultiplesDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'SmallMultiplesDimensionFieldList' })

export type SmallMultiplesDimensionFieldList = typeof SmallMultiplesDimensionFieldListSchema.infer

export const BarChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category (y-axis) field well of a bar chart.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a bar chart. Values are aggregated by category.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The color (group/color) field well of a bar chart.'),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a bar chart.'),
  ),
})
  .describe('The aggregated field wells of a bar chart.')
  .configure({ ref: 'BarChartAggregatedFieldWells' })

export type BarChartAggregatedFieldWells = typeof BarChartAggregatedFieldWellsSchema.infer

export const BarChartFieldWellsSchema = type({
  'BarChartAggregatedFieldWells?': type(BarChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a bar chart.'),
  ),
})
  .describe(
    '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'BarChartFieldWells' })

export type BarChartFieldWells = typeof BarChartFieldWellsSchema.infer

export const FieldSortOptionsListSchema = type(type(FieldSortOptionsSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'FieldSortOptionsList' })

export type FieldSortOptionsList = typeof FieldSortOptionsListSchema.infer

export const OtherCategoriesSchema = type("'INCLUDE' | 'EXCLUDE'").configure({
  ref: 'OtherCategories',
})

export type OtherCategories = typeof OtherCategoriesSchema.infer

export const ItemsLimitConfigurationSchema = type({
  'ItemsLimit?': type(LongSchema).and(
    type('unknown').describe(
      'The limit on how many items of a field are showed in the chart. For example, the number of slices that are displayed in a pie chart.',
    ),
  ),
  'OtherCategories?': type(OtherCategoriesSchema).and(
    type('unknown').describe(
      '<p>The <code>Show other</code> of an axis in the chart. Choose one of the following options:</p> <ul> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>EXCLUDE</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('The limit configuration of the visual display for an axis.')
  .configure({ ref: 'ItemsLimitConfiguration' })

export type ItemsLimitConfiguration = typeof ItemsLimitConfigurationSchema.infer

export const BarChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of categories displayed in a bar chart.'),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of color fields in a bar chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of values displayed in a bar chart.'),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
})
  .describe('sort-configuration-description')
  .configure({ ref: 'BarChartSortConfiguration' })

export type BarChartSortConfiguration = typeof BarChartSortConfigurationSchema.infer

export const BarChartOrientationSchema = type("'HORIZONTAL' | 'VERTICAL'").configure({
  ref: 'BarChartOrientation',
})

export type BarChartOrientation = typeof BarChartOrientationSchema.infer

export const BarsArrangementSchema = type("'CLUSTERED' | 'STACKED' | 'STACKED_PERCENT'").configure({
  ref: 'BarsArrangement',
})

export type BarsArrangement = typeof BarsArrangementSchema.infer

export const DataPathColorSchema = type({
  Element: type(DataPathValueSchema).and(
    type('unknown').describe('The element that the color needs to be applied to.'),
  ),
  Color: type(HexColorSchema).and(
    type('unknown').describe('The color that needs to be applied to the element.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The time granularity of the field that the color needs to be applied to.',
    ),
  ),
})
  .describe('The color map that determines the color options for a particular element.')
  .configure({ ref: 'DataPathColor' })

export type DataPathColor = typeof DataPathColorSchema.infer

export const DataPathColorListSchema = type(type(DataPathColorSchema).array())
  .and(type('unknown[] <= 5000'))
  .configure({ ref: 'DataPathColorList' })

export type DataPathColorList = typeof DataPathColorListSchema.infer

export const VisualPaletteSchema = type({
  'ChartColor?': type(HexColorSchema).and(
    type('unknown').describe('The chart color options for the visual palette.'),
  ),
  'ColorMap?': type(DataPathColorListSchema).and(
    type('unknown').describe('The color map options for the visual palette.'),
  ),
})
  .describe('The visual display options for the visual palette.')
  .configure({ ref: 'VisualPalette' })

export type VisualPalette = typeof VisualPaletteSchema.infer

export const VisiblePanelRowsSchema = type('number.integer >= 1 & number.integer <= 10').configure({
  ref: 'VisiblePanelRows',
})

export type VisiblePanelRows = typeof VisiblePanelRowsSchema.infer

export const VisiblePanelColumnsSchema = type(
  'number.integer >= 1 & number.integer <= 10',
).configure({ ref: 'VisiblePanelColumns' })

export type VisiblePanelColumns = typeof VisiblePanelColumnsSchema.infer

export const PanelTitleOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not panel titles are displayed.'),
  ),
  'FontConfiguration?': FontConfigurationSchema,
  'HorizontalTextAlignment?': type(HorizontalTextAlignmentSchema).and(
    type('unknown').describe('Sets the horizontal text alignment of the title within each panel.'),
  ),
})
  .describe('The options that determine the title styles for each small multiples panel.')
  .configure({ ref: 'PanelTitleOptions' })

export type PanelTitleOptions = typeof PanelTitleOptionsSchema.infer

export const PanelBorderStyleSchema = type("'SOLID' | 'DASHED' | 'DOTTED'").configure({
  ref: 'PanelBorderStyle',
})

export type PanelBorderStyle = typeof PanelBorderStyleSchema.infer

export const HexColorWithTransparencySchema = type('string')
  .and(/^#[A-F0-9]{6}(?:[A-F0-9]{2})?$/)
  .configure({ ref: 'HexColorWithTransparency' })

export type HexColorWithTransparency = typeof HexColorWithTransparencySchema.infer

export const PanelConfigurationSchema = type({
  'Title?': type(PanelTitleOptionsSchema).and(
    type('unknown').describe('Configures the title display within each small multiples panel.'),
  ),
  'BorderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not each panel displays a border.'),
  ),
  'BorderThickness?': type(PixelLengthSchema).and(
    type('unknown').describe('Sets the line thickness of panel borders.'),
  ),
  'BorderStyle?': type(PanelBorderStyleSchema).and(
    type('unknown').describe('Sets the line style of panel borders.'),
  ),
  'BorderColor?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('Sets the line color of panel borders.'),
  ),
  'GutterVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines whether or not negative space between sibling panels is rendered.',
    ),
  ),
  'GutterSpacing?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'Sets the total amount of negative space to display between sibling panels.',
    ),
  ),
  'BackgroundVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines whether or not a background for each small multiples panel is rendered.',
    ),
  ),
  'BackgroundColor?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('Sets the background color for each panel.'),
  ),
})
  .describe(
    'A collection of options that configure how each panel displays in a small multiples chart.',
  )
  .configure({ ref: 'PanelConfiguration' })

export type PanelConfiguration = typeof PanelConfigurationSchema.infer

export const SmallMultiplesOptionsSchema = type({
  'MaxVisibleRows?': type(VisiblePanelRowsSchema).and(
    type('unknown').describe(
      '<p>Sets the maximum number of visible rows to display in the grid of small multiples panels.</p> <p>The default value is <code>Auto</code>, which automatically adjusts the rows in the grid to fit the overall layout and size of the given chart.</p>',
    ),
  ),
  'MaxVisibleColumns?': type(VisiblePanelColumnsSchema).and(
    type('unknown').describe(
      '<p>Sets the maximum number of visible columns to display in the grid of small multiples panels.</p> <p>The default is <code>Auto</code>, which automatically adjusts the columns in the grid to fit the overall layout and size of the given chart.</p>',
    ),
  ),
  'PanelConfiguration?': type(PanelConfigurationSchema).and(
    type('unknown').describe('Configures the display options for each small multiples panel.'),
  ),
})
  .describe("Options that determine the layout and display options of a chart's small multiples.")
  .configure({ ref: 'SmallMultiplesOptions' })

export type SmallMultiplesOptions = typeof SmallMultiplesOptionsSchema.infer

export const AxisTickLabelOptionsSchema = type({
  'LabelOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('Determines whether or not the axis ticks are visible.'),
  ),
  'RotationAngle?': type(DoubleSchema).and(
    type('unknown').describe('The rotation angle of the axis tick labels.'),
  ),
})
  .describe('The tick label options of an axis.')
  .configure({ ref: 'AxisTickLabelOptions' })

export type AxisTickLabelOptions = typeof AxisTickLabelOptionsSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const AxisLinearScaleSchema = type({
  'StepCount?': type(IntegerSchema).and(
    type('unknown').describe('The step count setup of a linear axis.'),
  ),
  'StepSize?': type(DoubleSchema).and(
    type('unknown').describe('The step size setup of a linear axis.'),
  ),
})
  .describe(
    '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'AxisLinearScale' })

export type AxisLinearScale = typeof AxisLinearScaleSchema.infer

export const AxisLogarithmicScaleSchema = type({
  'Base?': type(DoubleSchema).and(
    type('unknown').describe('The base setup of a logarithmic axis scale.'),
  ),
})
  .describe('The logarithmic axis scale setup.')
  .configure({ ref: 'AxisLogarithmicScale' })

export type AxisLogarithmicScale = typeof AxisLogarithmicScaleSchema.infer

export const AxisScaleSchema = type({
  'Linear?': type(AxisLinearScaleSchema).and(
    type('unknown').describe('The linear axis scale setup.'),
  ),
  'Logarithmic?': type(AxisLogarithmicScaleSchema).and(
    type('unknown').describe('The logarithmic axis scale setup.'),
  ),
})
  .describe(
    '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'AxisScale' })

export type AxisScale = typeof AxisScaleSchema.infer

export const AxisDisplayMinMaxRangeSchema = type({
  'Minimum?': type(DoubleSchema).and(
    type('unknown').describe('The minimum setup for an axis display range.'),
  ),
  'Maximum?': type(DoubleSchema).and(
    type('unknown').describe('The maximum setup for an axis display range.'),
  ),
})
  .describe('The minimum and maximum setup for an axis display range.')
  .configure({ ref: 'AxisDisplayMinMaxRange' })

export type AxisDisplayMinMaxRange = typeof AxisDisplayMinMaxRangeSchema.infer

export const AxisDisplayDataDrivenRangeSchema = type({})
  .describe('The options that are saved for future extension.')
  .configure({ ref: 'AxisDisplayDataDrivenRange' })

export type AxisDisplayDataDrivenRange = typeof AxisDisplayDataDrivenRangeSchema.infer

export const AxisDisplayRangeSchema = type({
  'MinMax?': type(AxisDisplayMinMaxRangeSchema).and(
    type('unknown').describe('The minimum and maximum setup of an axis display range.'),
  ),
  'DataDriven?': type(AxisDisplayDataDrivenRangeSchema).and(
    type('unknown').describe('The data-driven setup of an axis display range.'),
  ),
})
  .describe(
    '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'AxisDisplayRange' })

export type AxisDisplayRange = typeof AxisDisplayRangeSchema.infer

export const NumericAxisOptionsSchema = type({
  'Scale?': type(AxisScaleSchema).and(
    type('unknown').describe('The scale setup of a numeric axis.'),
  ),
  'Range?': type(AxisDisplayRangeSchema).and(
    type('unknown').describe('The range setup of a numeric axis.'),
  ),
})
  .describe('The options for an axis with a numeric field.')
  .configure({ ref: 'NumericAxisOptions' })

export type NumericAxisOptions = typeof NumericAxisOptionsSchema.infer

export const DateAxisOptionsSchema = type({
  'MissingDateVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not missing dates are displayed.'),
  ),
})
  .describe('The options that determine how a date axis is displayed.')
  .configure({ ref: 'DateAxisOptions' })

export type DateAxisOptions = typeof DateAxisOptionsSchema.infer

export const AxisDataOptionsSchema = type({
  'NumericAxisOptions?': type(NumericAxisOptionsSchema).and(
    type('unknown').describe('The options for an axis with a numeric field.'),
  ),
  'DateAxisOptions?': type(DateAxisOptionsSchema).and(
    type('unknown').describe('The options for an axis with a date field.'),
  ),
})
  .describe(
    '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'AxisDataOptions' })

export type AxisDataOptions = typeof AxisDataOptionsSchema.infer

export const PercentNumberSchema = type('number >= 0 & number <= 100').configure({
  ref: 'PercentNumber',
})

export type PercentNumber = typeof PercentNumberSchema.infer

export const PercentVisibleRangeSchema = type({
  'From?': type(PercentNumberSchema).and(type('unknown').describe('The lower bound of the range.')),
  'To?': type(PercentNumberSchema).and(type('unknown').describe('The top bound of the range.')),
})
  .describe('The percent range in the visible range.')
  .configure({ ref: 'PercentVisibleRange' })

export type PercentVisibleRange = typeof PercentVisibleRangeSchema.infer

export const VisibleRangeOptionsSchema = type({
  'PercentRange?': type(PercentVisibleRangeSchema).and(
    type('unknown').describe('The percent range in the visible range.'),
  ),
})
  .describe('The range options for the data zoom scroll bar.')
  .configure({ ref: 'VisibleRangeOptions' })

export type VisibleRangeOptions = typeof VisibleRangeOptionsSchema.infer

export const ScrollBarOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the data zoom scroll bar.'),
  ),
  'VisibleRange?': type(VisibleRangeOptionsSchema).and(
    type('unknown').describe('The visibility range for the data zoom scroll bar.'),
  ),
})
  .describe('The visual display options for a data zoom scroll bar.')
  .configure({ ref: 'ScrollBarOptions' })

export type ScrollBarOptions = typeof ScrollBarOptionsSchema.infer

export const AxisDisplayOptionsSchema = type({
  'TickLabelOptions?': type(AxisTickLabelOptionsSchema).and(
    type('unknown').describe('The tick label options of an axis.'),
  ),
  'AxisLineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the axis line is visible.'),
  ),
  'GridLineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the grid line is visible.'),
  ),
  'DataOptions?': type(AxisDataOptionsSchema).and(
    type('unknown').describe('The data options for an axis.'),
  ),
  'ScrollbarOptions?': type(ScrollBarOptionsSchema).and(
    type('unknown').describe('The scroll bar options for an axis.'),
  ),
  'AxisOffset?': type(PixelLengthSchema).and(
    type('unknown').describe(
      "The offset value that determines the starting placement of the axis within a visual's bounds.",
    ),
  ),
})
  .describe('The display options for the axis label.')
  .configure({ ref: 'AxisDisplayOptions' })

export type AxisDisplayOptions = typeof AxisDisplayOptionsSchema.infer

export const AxisLabelReferenceOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field that the axis label is targeted to.'),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the axis label is targeted to.'),
  ),
})
  .describe('The reference that specifies where the axis label is applied to.')
  .configure({ ref: 'AxisLabelReferenceOptions' })

export type AxisLabelReferenceOptions = typeof AxisLabelReferenceOptionsSchema.infer

export const AxisLabelOptionsSchema = type({
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the axis label.'),
  ),
  'CustomLabel?': type(StringSchema).and(type('unknown').describe('The text for the axis label.')),
  'ApplyTo?': type(AxisLabelReferenceOptionsSchema).and(
    type('unknown').describe('The options that indicate which field the label belongs to.'),
  ),
})
  .describe(
    'The label options for a chart axis. You must specify the field that the label is targeted to.',
  )
  .configure({ ref: 'AxisLabelOptions' })

export type AxisLabelOptions = typeof AxisLabelOptionsSchema.infer

export const AxisLabelOptionsListSchema = type(type(AxisLabelOptionsSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'AxisLabelOptionsList' })

export type AxisLabelOptionsList = typeof AxisLabelOptionsListSchema.infer

export const ChartAxisLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>The visibility of an axis label on a chart. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code>: Shows the axis.</p> </li> <li> <p> <code>HIDDEN</code>: Hides the axis.</p> </li> </ul>',
    ),
  ),
  'SortIconVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "The visibility configuration of the sort icon on a chart's axis label.",
    ),
  ),
  'AxisLabelOptions?': type(AxisLabelOptionsListSchema).and(
    type('unknown').describe('The label options for a chart axis.'),
  ),
})
  .describe('The label options for an axis on a chart.')
  .configure({ ref: 'ChartAxisLabelOptions' })

export type ChartAxisLabelOptions = typeof ChartAxisLabelOptionsSchema.infer

export const LegendPositionSchema = type("'AUTO' | 'RIGHT' | 'BOTTOM' | 'TOP'").configure({
  ref: 'LegendPosition',
})

export type LegendPosition = typeof LegendPositionSchema.infer

export const LegendOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the legend is visible.'),
  ),
  'Title?': type(LabelOptionsSchema).and(
    type('unknown').describe('The custom title for the legend.'),
  ),
  'Position?': type(LegendPositionSchema).and(
    type('unknown').describe(
      '<p>The positions for the legend. Choose one of the following options:</p> <ul> <li> <p> <code>AUTO</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> <li> <p> <code>BOTTOM</code> </p> </li> <li> <p> <code>LEFT</code> </p> </li> </ul>',
    ),
  ),
  'Width?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width of the legend. If this value is omitted, a default width is used when rendering.',
    ),
  ),
  'Height?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The height of the legend. If this value is omitted, a default height is used when rendering.',
    ),
  ),
})
  .describe('The options for the legend setup of a visual.')
  .configure({ ref: 'LegendOptions' })

export type LegendOptions = typeof LegendOptionsSchema.infer

export const FieldLabelTypeSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe('Indicates the field that is targeted by the field label.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the field label.'),
  ),
})
  .describe('The field label type.')
  .configure({ ref: 'FieldLabelType' })

export type FieldLabelType = typeof FieldLabelTypeSchema.infer

export const DataPathLabelTypeSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe(
      'The field ID of the field that the data label needs to be applied to.',
    ),
  ),
  'FieldValue?': type(FieldValueSchema).and(
    type('unknown').describe('The actual value of the field that is labeled.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the data label.'),
  ),
})
  .describe('The option that specifies individual data values for labels.')
  .configure({ ref: 'DataPathLabelType' })

export type DataPathLabelType = typeof DataPathLabelTypeSchema.infer

export const RangeEndsLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the range ends label.'),
  ),
})
  .describe('The range ends label type of a data path label.')
  .configure({ ref: 'RangeEndsLabelType' })

export type RangeEndsLabelType = typeof RangeEndsLabelTypeSchema.infer

export const MinimumLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the minimum label.'),
  ),
})
  .describe('The minimum label of a data path label.')
  .configure({ ref: 'MinimumLabelType' })

export type MinimumLabelType = typeof MinimumLabelTypeSchema.infer

export const MaximumLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the maximum label.'),
  ),
})
  .describe('The maximum label of a data path label.')
  .configure({ ref: 'MaximumLabelType' })

export type MaximumLabelType = typeof MaximumLabelTypeSchema.infer

export const DataLabelTypeSchema = type({
  'FieldLabelType?': type(FieldLabelTypeSchema).and(
    type('unknown').describe('Determines the label configuration for the entire field.'),
  ),
  'DataPathLabelType?': type(DataPathLabelTypeSchema).and(
    type('unknown').describe('The option that specifies individual data values for labels.'),
  ),
  'RangeEndsLabelType?': type(RangeEndsLabelTypeSchema).and(
    type('unknown').describe('Determines the label configuration for range end value in a visual.'),
  ),
  'MinimumLabelType?': type(MinimumLabelTypeSchema).and(
    type('unknown').describe(
      'Determines the label configuration for the minimum value in a visual.',
    ),
  ),
  'MaximumLabelType?': type(MaximumLabelTypeSchema).and(
    type('unknown').describe(
      'Determines the label configuration for the maximum value in a visual.',
    ),
  ),
})
  .describe(
    '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'DataLabelType' })

export type DataLabelType = typeof DataLabelTypeSchema.infer

export const DataLabelTypesSchema = type(type(DataLabelTypeSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DataLabelTypes' })

export type DataLabelTypes = typeof DataLabelTypesSchema.infer

export const DataLabelPositionSchema = type(
  "'INSIDE' | 'OUTSIDE' | 'LEFT' | 'TOP' | 'BOTTOM' | 'RIGHT'",
).configure({ ref: 'DataLabelPosition' })

export type DataLabelPosition = typeof DataLabelPositionSchema.infer

export const DataLabelContentSchema = type("'VALUE' | 'PERCENT' | 'VALUE_AND_PERCENT'").configure({
  ref: 'DataLabelContent',
})

export type DataLabelContent = typeof DataLabelContentSchema.infer

export const DataLabelOverlapSchema = type("'DISABLE_OVERLAP' | 'ENABLE_OVERLAP'").configure({
  ref: 'DataLabelOverlap',
})

export type DataLabelOverlap = typeof DataLabelOverlapSchema.infer

export const DataLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the data labels.'),
  ),
  'CategoryLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the category field labels.'),
  ),
  'MeasureLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the measure field labels.'),
  ),
  'DataLabelTypes?': type(DataLabelTypesSchema).and(
    type('unknown').describe('The option that determines the data label type.'),
  ),
  'Position?': type(DataLabelPositionSchema).and(
    type('unknown').describe('Determines the position of the data labels.'),
  ),
  'LabelContent?': type(DataLabelContentSchema).and(
    type('unknown').describe('Determines the content of the data labels.'),
  ),
  'LabelFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('Determines the font configuration of the data labels.'),
  ),
  'LabelColor?': type(HexColorSchema).and(
    type('unknown').describe('Determines the color of the data labels.'),
  ),
  'Overlap?': type(DataLabelOverlapSchema).and(
    type('unknown').describe(
      'Determines whether overlap is enabled or disabled for the data labels.',
    ),
  ),
})
  .describe('The options that determine the presentation of the data labels.')
  .configure({ ref: 'DataLabelOptions' })

export type DataLabelOptions = typeof DataLabelOptionsSchema.infer

export const SelectedTooltipTypeSchema = type("'BASIC' | 'DETAILED'").configure({
  ref: 'SelectedTooltipType',
})

export type SelectedTooltipType = typeof SelectedTooltipTypeSchema.infer

export const TooltipTitleTypeSchema = type("'NONE' | 'PRIMARY_VALUE'").configure({
  ref: 'TooltipTitleType',
})

export type TooltipTitleType = typeof TooltipTitleTypeSchema.infer

export const FieldTooltipItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The unique ID of the field that is targeted by the tooltip.'),
  ),
  'Label?': type(StringSchema).and(type('unknown').describe('The label of the tooltip item.')),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the tooltip item.'),
  ),
})
  .describe('The tooltip item for the fields.')
  .configure({ ref: 'FieldTooltipItem' })

export type FieldTooltipItem = typeof FieldTooltipItemSchema.infer

export const ColumnTooltipItemSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The target column of the tooltip item.'),
  ),
  'Label?': type(StringSchema).and(type('unknown').describe('The label of the tooltip item.')),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the tooltip item.'),
  ),
  'Aggregation?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the column tooltip item.'),
  ),
})
  .describe('The tooltip item for the columns that are not part of a field well.')
  .configure({ ref: 'ColumnTooltipItem' })

export type ColumnTooltipItem = typeof ColumnTooltipItemSchema.infer

export const TooltipItemSchema = type({
  'FieldTooltipItem?': type(FieldTooltipItemSchema).and(
    type('unknown').describe('The tooltip item for the fields.'),
  ),
  'ColumnTooltipItem?': type(ColumnTooltipItemSchema).and(
    type('unknown').describe('The tooltip item for the columns that are not part of a field well.'),
  ),
})
  .describe(
    '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'TooltipItem' })

export type TooltipItem = typeof TooltipItemSchema.infer

export const TooltipItemListSchema = type(type(TooltipItemSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TooltipItemList' })

export type TooltipItemList = typeof TooltipItemListSchema.infer

export const FieldBasedTooltipSchema = type({
  'AggregationVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of <code>Show aggregations</code>.'),
  ),
  'TooltipTitleType?': type(TooltipTitleTypeSchema).and(
    type('unknown').describe(
      "<p>The type for the &gt;tooltip title. Choose one of the following options:</p> <ul> <li> <p> <code>NONE</code>: Doesn't use the primary value as the title.</p> </li> <li> <p> <code>PRIMARY_VALUE</code>: Uses primary value as the title.</p> </li> </ul>",
    ),
  ),
  'TooltipFields?': type(TooltipItemListSchema).and(
    type('unknown').describe('The fields configuration in the tooltip.'),
  ),
})
  .describe('The setup for the detailed tooltip.')
  .configure({ ref: 'FieldBasedTooltip' })

export type FieldBasedTooltip = typeof FieldBasedTooltipSchema.infer

export const TooltipOptionsSchema = type({
  'TooltipVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the tooltip is visible.'),
  ),
  'SelectedTooltipType?': type(SelectedTooltipTypeSchema).and(
    type('unknown').describe(
      '<p>The selected type for the tooltip. Choose one of the following options:</p> <ul> <li> <p> <code>BASIC</code>: A basic tooltip.</p> </li> <li> <p> <code>DETAILED</code>: A detailed tooltip.</p> </li> </ul>',
    ),
  ),
  'FieldBasedTooltip?': type(FieldBasedTooltipSchema).and(
    type('unknown').describe(
      'The setup for the detailed tooltip. The tooltip setup is always saved. The display type is decided based on the tooltip type.',
    ),
  ),
})
  .describe('The display options for the visual tooltip.')
  .configure({ ref: 'TooltipOptions' })

export type TooltipOptions = typeof TooltipOptionsSchema.infer

export const ReferenceLineStaticDataConfigurationSchema = type({
  Value: type(SensitiveDoubleSchema).and(
    type('unknown').describe('The double input of the static data.'),
  ),
})
  .describe('The static data configuration of the reference line data configuration.')
  .configure({ ref: 'ReferenceLineStaticDataConfiguration' })

export type ReferenceLineStaticDataConfiguration =
  typeof ReferenceLineStaticDataConfigurationSchema.infer

export const ReferenceLineDynamicDataConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the dynamic data targets.'),
  ),
  MeasureAggregationFunction: type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function that is used in the dynamic data.'),
  ),
  Calculation: type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('The calculation that is used in the dynamic data.'),
  ),
})
  .describe('The dynamic configuration of the reference line data configuration.')
  .configure({ ref: 'ReferenceLineDynamicDataConfiguration' })

export type ReferenceLineDynamicDataConfiguration =
  typeof ReferenceLineDynamicDataConfigurationSchema.infer

export const AxisBindingSchema = type("'PRIMARY_YAXIS' | 'SECONDARY_YAXIS'").configure({
  ref: 'AxisBinding',
})

export type AxisBinding = typeof AxisBindingSchema.infer

export const ReferenceLineDataConfigurationSchema = type({
  'StaticConfiguration?': type(ReferenceLineStaticDataConfigurationSchema).and(
    type('unknown').describe(
      'The static data configuration of the reference line data configuration.',
    ),
  ),
  'DynamicConfiguration?': type(ReferenceLineDynamicDataConfigurationSchema).and(
    type('unknown').describe('The dynamic configuration of the reference line data configuration.'),
  ),
  'AxisBinding?': type(AxisBindingSchema).and(
    type('unknown').describe(
      '<p>The axis binding type of the reference line. Choose one of the following options:</p> <ul> <li> <p>PrimaryY</p> </li> <li> <p>SecondaryY</p> </li> </ul>',
    ),
  ),
})
  .describe('The data configuration of the reference line.')
  .configure({ ref: 'ReferenceLineDataConfiguration' })

export type ReferenceLineDataConfiguration = typeof ReferenceLineDataConfigurationSchema.infer

export const ReferenceLinePatternTypeSchema = type("'SOLID' | 'DASHED' | 'DOTTED'").configure({
  ref: 'ReferenceLinePatternType',
})

export type ReferenceLinePatternType = typeof ReferenceLinePatternTypeSchema.infer

export const ReferenceLineStyleConfigurationSchema = type({
  'Pattern?': type(ReferenceLinePatternTypeSchema).and(
    type('unknown').describe(
      '<p>The pattern type of the line style. Choose one of the following options:</p> <ul> <li> <p> <code>SOLID</code> </p> </li> <li> <p> <code>DASHED</code> </p> </li> <li> <p> <code>DOTTED</code> </p> </li> </ul>',
    ),
  ),
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The hex color of the reference line.'),
  ),
})
  .describe('The style configuration of the reference line.')
  .configure({ ref: 'ReferenceLineStyleConfiguration' })

export type ReferenceLineStyleConfiguration = typeof ReferenceLineStyleConfigurationSchema.infer

export const ReferenceLineValueLabelRelativePositionSchema = type(
  "'BEFORE_CUSTOM_LABEL' | 'AFTER_CUSTOM_LABEL'",
).configure({ ref: 'ReferenceLineValueLabelRelativePosition' })

export type ReferenceLineValueLabelRelativePosition =
  typeof ReferenceLineValueLabelRelativePositionSchema.infer

export const ReferenceLineValueLabelConfigurationSchema = type({
  'RelativePosition?': type(ReferenceLineValueLabelRelativePositionSchema).and(
    type('unknown').describe(
      '<p>The relative position of the value label. Choose one of the following options:</p> <ul> <li> <p> <code>BEFORE_CUSTOM_LABEL</code> </p> </li> <li> <p> <code>AFTER_CUSTOM_LABEL</code> </p> </li> </ul>',
    ),
  ),
  'FormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the value label.'),
  ),
})
  .describe('The value label configuration of the label in a reference line.')
  .configure({ ref: 'ReferenceLineValueLabelConfiguration' })

export type ReferenceLineValueLabelConfiguration =
  typeof ReferenceLineValueLabelConfigurationSchema.infer

export const ReferenceLineCustomLabelConfigurationSchema = type({
  CustomLabel: type(NonEmptyStringSchema).and(
    type('unknown').describe('The string text of the custom label.'),
  ),
})
  .describe('The configuration for a custom label on a <code>ReferenceLine</code>.')
  .configure({ ref: 'ReferenceLineCustomLabelConfiguration' })

export type ReferenceLineCustomLabelConfiguration =
  typeof ReferenceLineCustomLabelConfigurationSchema.infer

export const ReferenceLineLabelHorizontalPositionSchema = type(
  "'LEFT' | 'CENTER' | 'RIGHT'",
).configure({ ref: 'ReferenceLineLabelHorizontalPosition' })

export type ReferenceLineLabelHorizontalPosition =
  typeof ReferenceLineLabelHorizontalPositionSchema.infer

export const ReferenceLineLabelVerticalPositionSchema = type("'ABOVE' | 'BELOW'").configure({
  ref: 'ReferenceLineLabelVerticalPosition',
})

export type ReferenceLineLabelVerticalPosition =
  typeof ReferenceLineLabelVerticalPositionSchema.infer

export const ReferenceLineLabelConfigurationSchema = type({
  'ValueLabelConfiguration?': type(ReferenceLineValueLabelConfigurationSchema).and(
    type('unknown').describe('The value label configuration of the label in a reference line.'),
  ),
  'CustomLabelConfiguration?': type(ReferenceLineCustomLabelConfigurationSchema).and(
    type('unknown').describe('The custom label configuration of the label in a reference line.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the label in a reference line.'),
  ),
  'FontColor?': type(HexColorSchema).and(
    type('unknown').describe('The font color configuration of the label in a reference line.'),
  ),
  'HorizontalPosition?': type(ReferenceLineLabelHorizontalPositionSchema).and(
    type('unknown').describe(
      '<p>The horizontal position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>LEFT</code> </p> </li> <li> <p> <code>CENTER</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> </ul>',
    ),
  ),
  'VerticalPosition?': type(ReferenceLineLabelVerticalPositionSchema).and(
    type('unknown').describe(
      '<p>The vertical position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ABOVE</code> </p> </li> <li> <p> <code>BELOW</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('The label configuration of a reference line.')
  .configure({ ref: 'ReferenceLineLabelConfiguration' })

export type ReferenceLineLabelConfiguration = typeof ReferenceLineLabelConfigurationSchema.infer

export const ReferenceLineSchema = type({
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul>',
    ),
  ),
  DataConfiguration: type(ReferenceLineDataConfigurationSchema).and(
    type('unknown').describe('The data configuration of the reference line.'),
  ),
  'StyleConfiguration?': type(ReferenceLineStyleConfigurationSchema).and(
    type('unknown').describe('The style configuration of the reference line.'),
  ),
  'LabelConfiguration?': type(ReferenceLineLabelConfigurationSchema).and(
    type('unknown').describe('The label configuration of the reference line.'),
  ),
})
  .describe('The reference line visual display options.')
  .configure({ ref: 'ReferenceLine' })

export type ReferenceLine = typeof ReferenceLineSchema.infer

export const ReferenceLineListSchema = type(type(ReferenceLineSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'ReferenceLineList' })

export type ReferenceLineList = typeof ReferenceLineListSchema.infer

export const ContributorDimensionListSchema = type(type(ColumnIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 4'))
  .configure({ ref: 'ContributorDimensionList' })

export type ContributorDimensionList = typeof ContributorDimensionListSchema.infer

export const ContributionAnalysisDefaultSchema = type({
  MeasureFieldId: type(FieldIdSchema).and(
    type('unknown').describe('The measure field that is used in the contribution analysis.'),
  ),
  ContributorDimensions: type(ContributorDimensionListSchema).and(
    type('unknown').describe(
      'The dimensions columns that are used in the contribution analysis, usually a list of <code>ColumnIdentifiers</code>.',
    ),
  ),
})
  .describe('The contribution analysis visual display for a line, pie, or bar chart.')
  .configure({ ref: 'ContributionAnalysisDefault' })

export type ContributionAnalysisDefault = typeof ContributionAnalysisDefaultSchema.infer

export const ContributionAnalysisDefaultListSchema = type(
  type(ContributionAnalysisDefaultSchema).array(),
)
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'ContributionAnalysisDefaultList' })

export type ContributionAnalysisDefaultList = typeof ContributionAnalysisDefaultListSchema.infer

export const BarChartConfigurationSchema = type({
  'FieldWells?': type(BarChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(BarChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>BarChartVisual</code>.'),
  ),
  'Orientation?': type(BarChartOrientationSchema).and(
    type('unknown').describe(
      '<p>The orientation of the bars in a bar chart visual. There are two valid values in this structure:</p> <ul> <li> <p> <code>HORIZONTAL</code>: Used for charts that have horizontal bars. Visuals that use this value are horizontal bar charts, horizontal stacked bar charts, and horizontal stacked 100% bar charts.</p> </li> <li> <p> <code>VERTICAL</code>: Used for charts that have vertical bars. Visuals that use this value are vertical bar charts, vertical stacked bar charts, and vertical stacked 100% bar charts.</p> </li> </ul>',
    ),
  ),
  'BarsArrangement?': type(BarsArrangementSchema).and(
    type('unknown').describe(
      'Determines the arrangement of the bars. The orientation and arrangement of bars determine the type of bar that is used in the visual.',
    ),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) for bar chart category.',
    ),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a bar chart.',
    ),
  ),
  'ValueAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) for a bar chart value.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a bar chart value.',
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a color that is used in a bar chart.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe(
      'The contribution analysis (anomaly configuration) setup of the visual.',
    ),
  ),
})
  .describe('The configuration of a <code>BarChartVisual</code>.')
  .configure({ ref: 'BarChartConfiguration' })

export type BarChartConfiguration = typeof BarChartConfigurationSchema.infer

export const ExplicitHierarchyColumnListSchema = type(type(ColumnIdentifierSchema).array())
  .and(type('2 <= unknown[] <= 10'))
  .configure({ ref: 'ExplicitHierarchyColumnList' })

export type ExplicitHierarchyColumnList = typeof ExplicitHierarchyColumnListSchema.infer

export const NumericEqualityDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The value of the double input numeric drill down filter.'),
  ),
})
  .describe('The category drill down filter.')
  .configure({ ref: 'NumericEqualityDrillDownFilter' })

export type NumericEqualityDrillDownFilter = typeof NumericEqualityDrillDownFilterSchema.infer

export const CategoryValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'CategoryValue' })

export type CategoryValue = typeof CategoryValueSchema.infer

export const CategoryValueListSchema = type(type(CategoryValueSchema).array())
  .and(type('unknown[] <= 100000'))
  .configure({ ref: 'CategoryValueList' })

export type CategoryValueList = typeof CategoryValueListSchema.infer

export const CategoryDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  CategoryValues: type(CategoryValueListSchema).and(
    type('unknown').describe(
      'A list of the string inputs that are the values of the category drill down filter.',
    ),
  ),
})
  .describe('The numeric equality type drill down filter.')
  .configure({ ref: 'CategoryDrillDownFilter' })

export type CategoryDrillDownFilter = typeof CategoryDrillDownFilterSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const TimeRangeDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  RangeMinimum: type(TimestampSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  RangeMaximum: type(TimestampSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  TimeGranularity: type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
})
  .describe('The time range drill down filter.')
  .configure({ ref: 'TimeRangeDrillDownFilter' })

export type TimeRangeDrillDownFilter = typeof TimeRangeDrillDownFilterSchema.infer

export const DrillDownFilterSchema = type({
  'NumericEqualityFilter?': type(NumericEqualityDrillDownFilterSchema).and(
    type('unknown').describe(
      'The numeric equality type drill down filter. This filter is used for number type columns.',
    ),
  ),
  'CategoryFilter?': type(CategoryDrillDownFilterSchema).and(
    type('unknown').describe(
      'The category type drill down filter. This filter is used for string type columns.',
    ),
  ),
  'TimeRangeFilter?': type(TimeRangeDrillDownFilterSchema).and(
    type('unknown').describe(
      'The time range drill down filter. This filter is used for date time columns.',
    ),
  ),
})
  .describe(
    '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'DrillDownFilter' })

export type DrillDownFilter = typeof DrillDownFilterSchema.infer

export const DrillDownFilterListSchema = type(type(DrillDownFilterSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'DrillDownFilterList' })

export type DrillDownFilterList = typeof DrillDownFilterListSchema.infer

export const ExplicitHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the explicit hierarchy.'),
  ),
  Columns: type(ExplicitHierarchyColumnListSchema).and(
    type('unknown').describe('The list of columns that define the explicit hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the explicit hierarchy.',
    ),
  ),
})
  .describe(
    "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
  )
  .configure({ ref: 'ExplicitHierarchy' })

export type ExplicitHierarchy = typeof ExplicitHierarchySchema.infer

export const DateTimeHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the <code>DateTime</code> hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the <code>DateTime</code> hierarchy.',
    ),
  ),
})
  .describe('The option that determines the hierarchy of any <code>DateTime</code> fields.')
  .configure({ ref: 'DateTimeHierarchy' })

export type DateTimeHierarchy = typeof DateTimeHierarchySchema.infer

export const PredefinedHierarchyColumnListSchema = type(type(ColumnIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'PredefinedHierarchyColumnList' })

export type PredefinedHierarchyColumnList = typeof PredefinedHierarchyColumnListSchema.infer

export const PredefinedHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the predefined hierarchy.'),
  ),
  Columns: type(PredefinedHierarchyColumnListSchema).and(
    type('unknown').describe('The list of columns that define the predefined hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the predefined hierarchy.',
    ),
  ),
})
  .describe(
    'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
  )
  .configure({ ref: 'PredefinedHierarchy' })

export type PredefinedHierarchy = typeof PredefinedHierarchySchema.infer

export const ColumnHierarchySchema = type({
  'ExplicitHierarchy?': type(ExplicitHierarchySchema).and(
    type('unknown').describe(
      "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
    ),
  ),
  'DateTimeHierarchy?': type(DateTimeHierarchySchema).and(
    type('unknown').describe(
      'The option that determines the hierarchy of any <code>DateTime</code> fields.',
    ),
  ),
  'PredefinedHierarchy?': type(PredefinedHierarchySchema).and(
    type('unknown').describe(
      'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
    ),
  ),
})
  .describe('The option that determines the hierarchy of the fields for a visual element.')
  .configure({ ref: 'ColumnHierarchy' })

export type ColumnHierarchy = typeof ColumnHierarchySchema.infer

export const ColumnHierarchyListSchema = type(type(ColumnHierarchySchema).array())
  .and(type('unknown[] <= 2'))
  .configure({ ref: 'ColumnHierarchyList' })

export type ColumnHierarchyList = typeof ColumnHierarchyListSchema.infer

export const BarChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(BarChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'BarChartVisual' })

export type BarChartVisual = typeof BarChartVisualSchema.infer

export const KPIFieldWellsSchema = type({
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a KPI visual.'),
  ),
  'TargetValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The target value field wells of a KPI visual.'),
  ),
  'TrendGroups?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The trend group field wells of a KPI visual.'),
  ),
})
  .describe('The field well configuration of a KPI visual.')
  .configure({ ref: 'KPIFieldWells' })

export type KPIFieldWells = typeof KPIFieldWellsSchema.infer

export const KPISortConfigurationSchema = type({
  'TrendGroupSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the trend group fields.'),
  ),
})
  .describe('The sort configuration of a KPI visual.')
  .configure({ ref: 'KPISortConfiguration' })

export type KPISortConfiguration = typeof KPISortConfigurationSchema.infer

export const ProgressBarOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the progress bar.'),
  ),
})
  .describe('The options that determine the presentation of the progress bar of a KPI visual.')
  .configure({ ref: 'ProgressBarOptions' })

export type ProgressBarOptions = typeof ProgressBarOptionsSchema.infer

export const TrendArrowOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the trend arrows.'),
  ),
})
  .describe('The options that determine the presentation of trend arrows in a KPI visual.')
  .configure({ ref: 'TrendArrowOptions' })

export type TrendArrowOptions = typeof TrendArrowOptionsSchema.infer

export const SecondaryValueOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the secondary value.'),
  ),
})
  .describe('The options that determine the presentation of the secondary value of a KPI visual.')
  .configure({ ref: 'SecondaryValueOptions' })

export type SecondaryValueOptions = typeof SecondaryValueOptionsSchema.infer

export const ComparisonMethodSchema = type(
  "'DIFFERENCE' | 'PERCENT_DIFFERENCE' | 'PERCENT'",
).configure({ ref: 'ComparisonMethod' })

export type ComparisonMethod = typeof ComparisonMethodSchema.infer

export const ComparisonFormatConfigurationSchema = type({
  'NumberDisplayFormatConfiguration?': type(NumberDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The number display format.'),
  ),
  'PercentageDisplayFormatConfiguration?': type(PercentageDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The percentage display format.'),
  ),
})
  .describe(
    '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ComparisonFormatConfiguration' })

export type ComparisonFormatConfiguration = typeof ComparisonFormatConfigurationSchema.infer

export const ComparisonConfigurationSchema = type({
  'ComparisonMethod?': type(ComparisonMethodSchema).and(
    type('unknown').describe(
      '<p>The method of the comparison. Choose from the following options:</p> <ul> <li> <p> <code>DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT_DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT</code> </p> </li> </ul>',
    ),
  ),
  'ComparisonFormat?': type(ComparisonFormatConfigurationSchema).and(
    type('unknown').describe('The format of the comparison.'),
  ),
})
  .describe('The comparison display configuration of a KPI or gauge chart.')
  .configure({ ref: 'ComparisonConfiguration' })

export type ComparisonConfiguration = typeof ComparisonConfigurationSchema.infer

export const PrimaryValueDisplayTypeSchema = type("'HIDDEN' | 'COMPARISON' | 'ACTUAL'").configure({
  ref: 'PrimaryValueDisplayType',
})

export type PrimaryValueDisplayType = typeof PrimaryValueDisplayTypeSchema.infer

export const KPIOptionsSchema = type({
  'ProgressBar?': type(ProgressBarOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the progress bar of a KPI visual.',
    ),
  ),
  'TrendArrows?': type(TrendArrowOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of trend arrows in a KPI visual.',
    ),
  ),
  'SecondaryValue?': type(SecondaryValueOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the secondary value of a KPI visual.',
    ),
  ),
  'Comparison?': type(ComparisonConfigurationSchema).and(
    type('unknown').describe('The comparison configuration of a KPI visual.'),
  ),
  'PrimaryValueDisplayType?': type(PrimaryValueDisplayTypeSchema).and(
    type('unknown').describe('The options that determine the primary value display type.'),
  ),
  'PrimaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the primary value font configuration.'),
  ),
  'SecondaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the secondary value font configuration.'),
  ),
})
  .describe('The options that determine the presentation of a KPI visual.')
  .configure({ ref: 'KPIOptions' })

export type KPIOptions = typeof KPIOptionsSchema.infer

export const KPIConfigurationSchema = type({
  'FieldWells?': type(KPIFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a KPI visual.'),
  ),
  'SortConfiguration?': type(KPISortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a KPI visual.'),
  ),
  'KPIOptions?': type(KPIOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of a KPI visual.'),
  ),
})
  .describe('The configuration of a KPI visual.')
  .configure({ ref: 'KPIConfiguration' })

export type KPIConfiguration = typeof KPIConfigurationSchema.infer

export const KPIPrimaryValueConditionalFormattingSchema = type({
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe("The conditional formatting of the primary value's text color."),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe("The conditional formatting of the primary value's icon."),
  ),
})
  .describe('The conditional formatting for the primary value of a KPI visual.')
  .configure({ ref: 'KPIPrimaryValueConditionalFormatting' })

export type KPIPrimaryValueConditionalFormatting =
  typeof KPIPrimaryValueConditionalFormattingSchema.infer

export const KPIProgressBarConditionalFormattingSchema = type({
  'ForegroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe("The conditional formatting of the progress bar's foreground color."),
  ),
})
  .describe('The conditional formatting for the progress bar of a KPI visual.')
  .configure({ ref: 'KPIProgressBarConditionalFormatting' })

export type KPIProgressBarConditionalFormatting =
  typeof KPIProgressBarConditionalFormattingSchema.infer

export const KPIConditionalFormattingOptionSchema = type({
  'PrimaryValue?': type(KPIPrimaryValueConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for the primary value of a KPI visual.'),
  ),
  'ProgressBar?': type(KPIProgressBarConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for the progress bar of a KPI visual.'),
  ),
})
  .describe('The conditional formatting options of a KPI visual.')
  .configure({ ref: 'KPIConditionalFormattingOption' })

export type KPIConditionalFormattingOption = typeof KPIConditionalFormattingOptionSchema.infer

export const KPIConditionalFormattingOptionListSchema = type(
  type(KPIConditionalFormattingOptionSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'KPIConditionalFormattingOptionList' })

export type KPIConditionalFormattingOptionList =
  typeof KPIConditionalFormattingOptionListSchema.infer

export const KPIConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(KPIConditionalFormattingOptionListSchema).and(
    type('unknown').describe('The conditional formatting options of a KPI visual.'),
  ),
})
  .describe('The conditional formatting of a KPI visual.')
  .configure({ ref: 'KPIConditionalFormatting' })

export type KPIConditionalFormatting = typeof KPIConditionalFormattingSchema.infer

export const KPIVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(KPIConfigurationSchema).and(
    type('unknown').describe('The configuration of a KPI visual.'),
  ),
  'ConditionalFormatting?': type(KPIConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a KPI visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'KPIVisual' })

export type KPIVisual = typeof KPIVisualSchema.infer

export const PieChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category (group/color) field wells of a pie chart.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a pie chart. Values are aggregated based on categories.',
    ),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a pie chart.'),
  ),
})
  .describe('The field well configuration of a pie chart.')
  .configure({ ref: 'PieChartAggregatedFieldWells' })

export type PieChartAggregatedFieldWells = typeof PieChartAggregatedFieldWellsSchema.infer

export const PieChartFieldWellsSchema = type({
  'PieChartAggregatedFieldWells?': type(PieChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a pie chart.'),
  ),
})
  .describe(
    '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'PieChartFieldWells' })

export type PieChartFieldWells = typeof PieChartFieldWellsSchema.infer

export const PieChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of categories that are displayed in a pie chart.',
    ),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
})
  .describe('The sort configuration of a pie chart.')
  .configure({ ref: 'PieChartSortConfiguration' })

export type PieChartSortConfiguration = typeof PieChartSortConfigurationSchema.infer

export const ArcThicknessSchema = type("'SMALL' | 'MEDIUM' | 'LARGE' | 'WHOLE'").configure({
  ref: 'ArcThickness',
})

export type ArcThickness = typeof ArcThicknessSchema.infer

export const ArcOptionsSchema = type({
  'ArcThickness?': type(ArcThicknessSchema).and(
    type('unknown').describe('The arc thickness of a <code>GaugeChartVisual</code>.'),
  ),
})
  .describe('The options that determine the arc thickness of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'ArcOptions' })

export type ArcOptions = typeof ArcOptionsSchema.infer

export const DonutCenterOptionsSchema = type({
  'LabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "Determines the visibility of the label in a donut chart. In the Amazon QuickSight console, this option is called <code>'Show total'</code>.",
    ),
  ),
})
  .describe(
    "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
  )
  .configure({ ref: 'DonutCenterOptions' })

export type DonutCenterOptions = typeof DonutCenterOptionsSchema.infer

export const DonutOptionsSchema = type({
  'ArcOptions?': type(ArcOptionsSchema).and(
    type('unknown').describe(
      '<p>The option for define the arc of the chart shape. Valid values are as follows:</p> <ul> <li> <p> <code>WHOLE</code> - A pie chart</p> </li> <li> <p> <code>SMALL</code>- A small-sized donut chart</p> </li> <li> <p> <code>MEDIUM</code>- A medium-sized donut chart</p> </li> <li> <p> <code>LARGE</code>- A large-sized donut chart</p> </li> </ul>',
    ),
  ),
  'DonutCenterOptions?': type(DonutCenterOptionsSchema).and(
    type('unknown').describe(
      "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
    ),
  ),
})
  .describe('The options for configuring a donut chart or pie chart.')
  .configure({ ref: 'DonutOptions' })

export type DonutOptions = typeof DonutOptionsSchema.infer

export const PieChartConfigurationSchema = type({
  'FieldWells?': type(PieChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(PieChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a pie chart.'),
  ),
  'DonutOptions?': type(DonutOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the shape of the chart. This option determines whether the chart is a pie chart or a donut chart.',
    ),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the group/color that is displayed in a pie chart.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The label options for the value that is displayed in a pie chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe(
      'The contribution analysis (anomaly configuration) setup of the visual.',
    ),
  ),
})
  .describe('The configuration of a pie chart.')
  .configure({ ref: 'PieChartConfiguration' })

export type PieChartConfiguration = typeof PieChartConfigurationSchema.infer

export const PieChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(PieChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a pie chart.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'PieChartVisual' })

export type PieChartVisual = typeof PieChartVisualSchema.infer

export const GaugeChartFieldWellsSchema = type({
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a <code>GaugeChartVisual</code>.'),
  ),
  'TargetValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The target value field wells of a <code>GaugeChartVisual</code>.'),
  ),
})
  .describe('The field well configuration of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartFieldWells' })

export type GaugeChartFieldWells = typeof GaugeChartFieldWellsSchema.infer

export const ArcAxisDisplayRangeSchema = type({
  'Min?': type(DoubleSchema).and(
    type('unknown').describe('The minimum value of the arc axis range.'),
  ),
  'Max?': type(DoubleSchema).and(
    type('unknown').describe('The maximum value of the arc axis range.'),
  ),
})
  .describe('The arc axis range of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'ArcAxisDisplayRange' })

export type ArcAxisDisplayRange = typeof ArcAxisDisplayRangeSchema.infer

export const ArcAxisConfigurationSchema = type({
  'Range?': type(ArcAxisDisplayRangeSchema).and(
    type('unknown').describe('The arc axis range of a <code>GaugeChartVisual</code>.'),
  ),
  'ReserveRange?': type(IntegerSchema).and(
    type('unknown').describe('The reserved range of the arc axis.'),
  ),
})
  .describe('The arc axis configuration of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'ArcAxisConfiguration' })

export type ArcAxisConfiguration = typeof ArcAxisConfigurationSchema.infer

export const ArcThicknessOptionsSchema = type("'SMALL' | 'MEDIUM' | 'LARGE'").configure({
  ref: 'ArcThicknessOptions',
})

export type ArcThicknessOptions = typeof ArcThicknessOptionsSchema.infer

export const ArcConfigurationSchema = type({
  'ArcAngle?': type(DoubleSchema).and(
    type('unknown').describe(
      'The option that determines the arc angle of a <code>GaugeChartVisual</code>.',
    ),
  ),
  'ArcThickness?': type(ArcThicknessOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
    ),
  ),
})
  .describe('The arc configuration of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'ArcConfiguration' })

export type ArcConfiguration = typeof ArcConfigurationSchema.infer

export const GaugeChartOptionsSchema = type({
  'PrimaryValueDisplayType?': type(PrimaryValueDisplayTypeSchema).and(
    type('unknown').describe('The options that determine the primary value display type.'),
  ),
  'Comparison?': type(ComparisonConfigurationSchema).and(
    type('unknown').describe('The comparison configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'ArcAxis?': type(ArcAxisConfigurationSchema).and(
    type('unknown').describe('The arc axis configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'Arc?': type(ArcConfigurationSchema).and(
    type('unknown').describe('The arc configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'PrimaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the primary value font configuration.'),
  ),
})
  .describe('The options that determine the presentation of the <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartOptions' })

export type GaugeChartOptions = typeof GaugeChartOptionsSchema.infer

export const GaugeChartConfigurationSchema = type({
  'FieldWells?': type(GaugeChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'GaugeChartOptions?': type(GaugeChartOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
    ),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'TooltipOptions?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe(
      'The visual palette configuration of a <code>GaugeChartVisual</code>.',
    ),
  ),
})
  .describe('The configuration of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartConfiguration' })

export type GaugeChartConfiguration = typeof GaugeChartConfigurationSchema.infer

export const GaugeChartPrimaryValueConditionalFormattingSchema = type({
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting of the primary value text color.'),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe('The conditional formatting of the primary value icon.'),
  ),
})
  .describe('The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartPrimaryValueConditionalFormatting' })

export type GaugeChartPrimaryValueConditionalFormatting =
  typeof GaugeChartPrimaryValueConditionalFormattingSchema.infer

export const GaugeChartArcConditionalFormattingSchema = type({
  'ForegroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting of the arc foreground color.'),
  ),
})
  .describe(
    'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
  )
  .configure({ ref: 'GaugeChartArcConditionalFormatting' })

export type GaugeChartArcConditionalFormatting =
  typeof GaugeChartArcConditionalFormattingSchema.infer

export const GaugeChartConditionalFormattingOptionSchema = type({
  'PrimaryValue?': type(GaugeChartPrimaryValueConditionalFormattingSchema).and(
    type('unknown').describe(
      'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
    ),
  ),
  'Arc?': type(GaugeChartArcConditionalFormattingSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
    ),
  ),
})
  .describe('Conditional formatting options of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartConditionalFormattingOption' })

export type GaugeChartConditionalFormattingOption =
  typeof GaugeChartConditionalFormattingOptionSchema.infer

export const GaugeChartConditionalFormattingOptionListSchema = type(
  type(GaugeChartConditionalFormattingOptionSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'GaugeChartConditionalFormattingOptionList' })

export type GaugeChartConditionalFormattingOptionList =
  typeof GaugeChartConditionalFormattingOptionListSchema.infer

export const GaugeChartConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(GaugeChartConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options of a <code>GaugeChartVisual</code>.'),
  ),
})
  .describe('The conditional formatting of a <code>GaugeChartVisual</code>.')
  .configure({ ref: 'GaugeChartConditionalFormatting' })

export type GaugeChartConditionalFormatting = typeof GaugeChartConditionalFormattingSchema.infer

export const GaugeChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(GaugeChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'ConditionalFormatting?': type(GaugeChartConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a <code>GaugeChartVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'GaugeChartVisual' })

export type GaugeChartVisual = typeof GaugeChartVisualSchema.infer

export const LineChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The category field wells of a line chart. Values are grouped by category fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a line chart. Values are aggregated based on categories.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The color field wells of a line chart. Values are grouped by category fields.',
    ),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a line chart.'),
  ),
})
  .describe('The field well configuration of a line chart.')
  .configure({ ref: 'LineChartAggregatedFieldWells' })

export type LineChartAggregatedFieldWells = typeof LineChartAggregatedFieldWellsSchema.infer

export const LineChartFieldWellsSchema = type({
  'LineChartAggregatedFieldWells?': type(LineChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a line chart.'),
  ),
})
  .describe('The field well configuration of a line chart.')
  .configure({ ref: 'LineChartFieldWells' })

export type LineChartFieldWells = typeof LineChartFieldWellsSchema.infer

export const LineChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of categories that are displayed in a line chart.',
    ),
  ),
  'ColorItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of lines that are displayed in a line chart.',
    ),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
})
  .describe('The sort configuration of a line chart.')
  .configure({ ref: 'LineChartSortConfiguration' })

export type LineChartSortConfiguration = typeof LineChartSortConfigurationSchema.infer

export const PeriodsForwardSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'PeriodsForward',
})

export type PeriodsForward = typeof PeriodsForwardSchema.infer

export const PeriodsBackwardSchema = type('number.integer >= 0 & number.integer <= 1000').configure(
  { ref: 'PeriodsBackward' },
)

export type PeriodsBackward = typeof PeriodsBackwardSchema.infer

export const PredictionIntervalSchema = type(
  'number.integer >= 50 & number.integer <= 95',
).configure({ ref: 'PredictionInterval' })

export type PredictionInterval = typeof PredictionIntervalSchema.infer

export const SeasonalitySchema = type('number.integer >= 1 & number.integer <= 180').configure({
  ref: 'Seasonality',
})

export type Seasonality = typeof SeasonalitySchema.infer

export const TimeBasedForecastPropertiesSchema = type({
  'PeriodsForward?': type(PeriodsForwardSchema).and(
    type('unknown').describe('The periods forward setup of a forecast computation.'),
  ),
  'PeriodsBackward?': type(PeriodsBackwardSchema).and(
    type('unknown').describe('The periods backward setup of a forecast computation.'),
  ),
  'UpperBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The upper boundary setup of a forecast computation.'),
  ),
  'LowerBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The lower boundary setup of a forecast computation.'),
  ),
  'PredictionInterval?': type(PredictionIntervalSchema).and(
    type('unknown').describe('The prediction interval setup of a forecast computation.'),
  ),
  'Seasonality?': type(SeasonalitySchema).and(
    type('unknown').describe(
      '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>NULL</code>: The input is set to <code>NULL</code>.</p> </li> <li> <p> <code>NON_NULL</code>: The input is set to a custom value.</p> </li> </ul>',
    ),
  ),
})
  .describe('The forecast properties setup of a forecast in the line chart.')
  .configure({ ref: 'TimeBasedForecastProperties' })

export type TimeBasedForecastProperties = typeof TimeBasedForecastPropertiesSchema.infer

export const WhatIfPointScenarioSchema = type({
  Date: type(TimestampSchema).and(
    type('unknown').describe('The date that you need the forecast results for.'),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The target value that you want to meet for the provided date.'),
  ),
})
  .describe('Provides the forecast to meet the target for a particular date.')
  .configure({ ref: 'WhatIfPointScenario' })

export type WhatIfPointScenario = typeof WhatIfPointScenarioSchema.infer

export const WhatIfRangeScenarioSchema = type({
  StartDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The start date in the date range that you need the forecast results for.',
    ),
  ),
  EndDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The end date in the date range that you need the forecast results for.',
    ),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The target value that you want to meet for the provided date range.'),
  ),
})
  .describe('Provides the forecast to meet the target for a particular date range.')
  .configure({ ref: 'WhatIfRangeScenario' })

export type WhatIfRangeScenario = typeof WhatIfRangeScenarioSchema.infer

export const ForecastScenarioSchema = type({
  'WhatIfPointScenario?': type(WhatIfPointScenarioSchema).and(
    type('unknown').describe('The what-if analysis forecast setup with the target date.'),
  ),
  'WhatIfRangeScenario?': type(WhatIfRangeScenarioSchema).and(
    type('unknown').describe('The what-if analysis forecast setup with the date range.'),
  ),
})
  .describe('The forecast scenario of a forecast in the line chart.')
  .configure({ ref: 'ForecastScenario' })

export type ForecastScenario = typeof ForecastScenarioSchema.infer

export const ForecastConfigurationSchema = type({
  'ForecastProperties?': type(TimeBasedForecastPropertiesSchema).and(
    type('unknown').describe('The forecast properties setup of a forecast in the line chart.'),
  ),
  'Scenario?': type(ForecastScenarioSchema).and(
    type('unknown').describe('The forecast scenario of a forecast in the line chart.'),
  ),
})
  .describe("The forecast configuration that is used in a line chart's display properties.")
  .configure({ ref: 'ForecastConfiguration' })

export type ForecastConfiguration = typeof ForecastConfigurationSchema.infer

export const ForecastConfigurationListSchema = type(type(ForecastConfigurationSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'ForecastConfigurationList' })

export type ForecastConfigurationList = typeof ForecastConfigurationListSchema.infer

export const LineChartTypeSchema = type("'LINE' | 'AREA' | 'STACKED_AREA'").configure({
  ref: 'LineChartType',
})

export type LineChartType = typeof LineChartTypeSchema.infer

export const MissingDataTreatmentOptionSchema = type(
  "'INTERPOLATE' | 'SHOW_AS_ZERO' | 'SHOW_AS_BLANK'",
).configure({ ref: 'MissingDataTreatmentOption' })

export type MissingDataTreatmentOption = typeof MissingDataTreatmentOptionSchema.infer

export const MissingDataConfigurationSchema = type({
  'TreatmentOption?': type(MissingDataTreatmentOptionSchema).and(
    type('unknown').describe(
      '<p>The treatment option that determines how missing data should be rendered. Choose from the following options:</p> <ul> <li> <p> <code>INTERPOLATE</code>: Interpolate missing values between the prior and the next known value.</p> </li> <li> <p> <code>SHOW_AS_ZERO</code>: Show missing values as the value <code>0</code>.</p> </li> <li> <p> <code>SHOW_AS_BLANK</code>: Display a blank space when rendering missing data.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'The configuration options that determine how missing data is treated during the rendering of a line chart.',
  )
  .configure({ ref: 'MissingDataConfiguration' })

export type MissingDataConfiguration = typeof MissingDataConfigurationSchema.infer

export const MissingDataConfigurationListSchema = type(type(MissingDataConfigurationSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'MissingDataConfigurationList' })

export type MissingDataConfigurationList = typeof MissingDataConfigurationListSchema.infer

export const LineSeriesAxisDisplayOptionsSchema = type({
  'AxisOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the line series axis.',
    ),
  ),
  'MissingDataConfigurations?': type(MissingDataConfigurationListSchema).and(
    type('unknown').describe(
      'The configuration options that determine how missing data is treated during the rendering of a line chart.',
    ),
  ),
})
  .describe('The series axis configuration of a line chart.')
  .configure({ ref: 'LineSeriesAxisDisplayOptions' })

export type LineSeriesAxisDisplayOptions = typeof LineSeriesAxisDisplayOptionsSchema.infer

export const LineInterpolationSchema = type("'LINEAR' | 'SMOOTH' | 'STEPPED'").configure({
  ref: 'LineInterpolation',
})

export type LineInterpolation = typeof LineInterpolationSchema.infer

export const LineChartLineStyleSchema = type("'SOLID' | 'DOTTED' | 'DASHED'").configure({
  ref: 'LineChartLineStyle',
})

export type LineChartLineStyle = typeof LineChartLineStyleSchema.infer

export const LineChartLineStyleSettingsSchema = type({
  'LineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Configuration option that determines whether to show the line for the series.',
    ),
  ),
  'LineInterpolation?': type(LineInterpolationSchema).and(
    type('unknown').describe(
      '<p>Interpolation style for line series.</p> <ul> <li> <p> <code>LINEAR</code>: Show as default, linear style.</p> </li> <li> <p> <code>SMOOTH</code>: Show as a smooth curve.</p> </li> <li> <p> <code>STEPPED</code>: Show steps in line.</p> </li> </ul>',
    ),
  ),
  'LineStyle?': type(LineChartLineStyleSchema).and(
    type('unknown').describe(
      '<p>Line style for line series.</p> <ul> <li> <p> <code>SOLID</code>: Show as a solid line.</p> </li> <li> <p> <code>DOTTED</code>: Show as a dotted line.</p> </li> <li> <p> <code>DASHED</code>: Show as a dashed line.</p> </li> </ul>',
    ),
  ),
  'LineWidth?': type(PixelLengthSchema).and(
    type('unknown').describe('Width that determines the line thickness.'),
  ),
})
  .describe('Line styles options for a line series in <code>LineChartVisual</code>.')
  .configure({ ref: 'LineChartLineStyleSettings' })

export type LineChartLineStyleSettings = typeof LineChartLineStyleSettingsSchema.infer

export const LineChartMarkerShapeSchema = type(
  "'CIRCLE' | 'TRIANGLE' | 'SQUARE' | 'DIAMOND' | 'ROUNDED_SQUARE'",
).configure({ ref: 'LineChartMarkerShape' })

export type LineChartMarkerShape = typeof LineChartMarkerShapeSchema.infer

export const LineChartMarkerStyleSettingsSchema = type({
  'MarkerVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Configuration option that determines whether to show the markers in the series.',
    ),
  ),
  'MarkerShape?': type(LineChartMarkerShapeSchema).and(
    type('unknown').describe(
      '<p>Shape option for markers in the series.</p> <ul> <li> <p> <code>CIRCLE</code>: Show marker as a circle.</p> </li> <li> <p> <code>TRIANGLE</code>: Show marker as a triangle.</p> </li> <li> <p> <code>SQUARE</code>: Show marker as a square.</p> </li> <li> <p> <code>DIAMOND</code>: Show marker as a diamond.</p> </li> <li> <p> <code>ROUNDED_SQUARE</code>: Show marker as a rounded square.</p> </li> </ul>',
    ),
  ),
  'MarkerSize?': type(PixelLengthSchema).and(
    type('unknown').describe('Size of marker in the series.'),
  ),
  'MarkerColor?': type(HexColorSchema).and(
    type('unknown').describe('Color of marker in the series.'),
  ),
})
  .describe('Marker styles options for a line series in <code>LineChartVisual</code>.')
  .configure({ ref: 'LineChartMarkerStyleSettings' })

export type LineChartMarkerStyleSettings = typeof LineChartMarkerStyleSettingsSchema.infer

export const LineChartDefaultSeriesSettingsSchema = type({
  'AxisBinding?': type(AxisBindingSchema).and(
    type('unknown').describe('The axis to which you are binding all line series to.'),
  ),
  'LineStyleSettings?': type(LineChartLineStyleSettingsSchema).and(
    type('unknown').describe('Line styles options for all line series in the visual.'),
  ),
  'MarkerStyleSettings?': type(LineChartMarkerStyleSettingsSchema).and(
    type('unknown').describe('Marker styles options for all line series in the visual.'),
  ),
})
  .describe(
    'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
  )
  .configure({ ref: 'LineChartDefaultSeriesSettings' })

export type LineChartDefaultSeriesSettings = typeof LineChartDefaultSeriesSettingsSchema.infer

export const LineChartSeriesSettingsSchema = type({
  'LineStyleSettings?': type(LineChartLineStyleSettingsSchema).and(
    type('unknown').describe(
      'Line styles options for a line series in <code>LineChartVisual</code>.',
    ),
  ),
  'MarkerStyleSettings?': type(LineChartMarkerStyleSettingsSchema).and(
    type('unknown').describe(
      'Marker styles options for a line series in <code>LineChartVisual</code>.',
    ),
  ),
})
  .describe('The options that determine the presentation of a line series in the visual')
  .configure({ ref: 'LineChartSeriesSettings' })

export type LineChartSeriesSettings = typeof LineChartSeriesSettingsSchema.infer

export const FieldSeriesItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe(
      'The field ID of the field for which you are setting the axis binding.',
    ),
  ),
  AxisBinding: type(AxisBindingSchema).and(
    type('unknown').describe('The axis that you are binding the field to.'),
  ),
  'Settings?': type(LineChartSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of line series associated to the field.',
    ),
  ),
})
  .describe('The field series item configuration of a line chart.')
  .configure({ ref: 'FieldSeriesItem' })

export type FieldSeriesItem = typeof FieldSeriesItemSchema.infer

export const DataFieldSeriesItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the field that you are setting the axis binding to.'),
  ),
  'FieldValue?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The field value of the field that you are setting the axis binding to.',
    ),
  ),
  AxisBinding: type(AxisBindingSchema).and(
    type('unknown').describe('The axis that you are binding the field to.'),
  ),
  'Settings?': type(LineChartSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of line series associated to the field.',
    ),
  ),
})
  .describe('The data field series item configuration of a line chart.')
  .configure({ ref: 'DataFieldSeriesItem' })

export type DataFieldSeriesItem = typeof DataFieldSeriesItemSchema.infer

export const SeriesItemSchema = type({
  'FieldSeriesItem?': type(FieldSeriesItemSchema).and(
    type('unknown').describe('The field series item configuration of a line chart.'),
  ),
  'DataFieldSeriesItem?': type(DataFieldSeriesItemSchema).and(
    type('unknown').describe('The data field series item configuration of a line chart.'),
  ),
})
  .describe(
    '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'SeriesItem' })

export type SeriesItem = typeof SeriesItemSchema.infer

export const SeriesItemListSchema = type(type(SeriesItemSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'SeriesItemList' })

export type SeriesItemList = typeof SeriesItemListSchema.infer

export const LineChartConfigurationSchema = type({
  'FieldWells?': type(LineChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a line chart.'),
  ),
  'SortConfiguration?': type(LineChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a line chart.'),
  ),
  'ForecastConfigurations?': type(ForecastConfigurationListSchema).and(
    type('unknown').describe('The forecast configuration of a line chart.'),
  ),
  'Type?': type(LineChartTypeSchema).and(
    type('unknown').describe('Determines the type of the line chart.'),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis label.'),
  ),
  'PrimaryYAxisDisplayOptions?': type(LineSeriesAxisDisplayOptionsSchema).and(
    type('unknown').describe('The series axis configuration of a line chart.'),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis label.'),
  ),
  'SecondaryYAxisDisplayOptions?': type(LineSeriesAxisDisplayOptionsSchema).and(
    type('unknown').describe('The series axis configuration of a line chart.'),
  ),
  'SecondaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the secondary y-axis label.',
    ),
  ),
  'DefaultSeriesSettings?': type(LineChartDefaultSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
    ),
  ),
  'Series?': type(SeriesItemListSchema).and(
    type('unknown').describe('The series item configuration of a line chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend configuration of a line chart.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a line chart.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference lines configuration of a line chart.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a line chart.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe("The default configuration of a line chart's contribution analysis."),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a line chart.'),
  ),
})
  .describe('The configuration of a line chart.')
  .configure({ ref: 'LineChartConfiguration' })

export type LineChartConfiguration = typeof LineChartConfigurationSchema.infer

export const LineChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(LineChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a line chart.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'LineChartVisual' })

export type LineChartVisual = typeof LineChartVisualSchema.infer

export const HeatMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'HeatMapDimensionFieldList' })

export type HeatMapDimensionFieldList = typeof HeatMapDimensionFieldListSchema.infer

export const HeatMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'HeatMapMeasureFieldList' })

export type HeatMapMeasureFieldList = typeof HeatMapMeasureFieldListSchema.infer

export const HeatMapAggregatedFieldWellsSchema = type({
  'Rows?': type(HeatMapDimensionFieldListSchema).and(
    type('unknown').describe('The rows field well of a heat map.'),
  ),
  'Columns?': type(HeatMapDimensionFieldListSchema).and(
    type('unknown').describe('The columns field well of a heat map.'),
  ),
  'Values?': type(HeatMapMeasureFieldListSchema).and(
    type('unknown').describe('The values field well of a heat map.'),
  ),
})
  .describe('The aggregated field wells of a heat map.')
  .configure({ ref: 'HeatMapAggregatedFieldWells' })

export type HeatMapAggregatedFieldWells = typeof HeatMapAggregatedFieldWellsSchema.infer

export const HeatMapFieldWellsSchema = type({
  'HeatMapAggregatedFieldWells?': type(HeatMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a heat map.'),
  ),
})
  .describe(
    '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'HeatMapFieldWells' })

export type HeatMapFieldWells = typeof HeatMapFieldWellsSchema.infer

export const HeatMapSortConfigurationSchema = type({
  'HeatMapRowSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The field sort configuration of the rows fields.'),
  ),
  'HeatMapColumnSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe(
      "The column sort configuration for heat map for columns that aren't a part of a field well.",
    ),
  ),
  'HeatMapRowItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of rows that are displayed in a heat map.'),
  ),
  'HeatMapColumnItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of columns that are displayed in a heat map.',
    ),
  ),
})
  .describe('The sort configuration of a heat map.')
  .configure({ ref: 'HeatMapSortConfiguration' })

export type HeatMapSortConfiguration = typeof HeatMapSortConfigurationSchema.infer

export const DataColorSchema = type({
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The color that is applied to the data value.'),
  ),
  'DataValue?': type(DoubleSchema).and(
    type('unknown').describe('The data value that the color is applied to.'),
  ),
})
  .describe('Determines the color that is applied to a particular data value.')
  .configure({ ref: 'DataColor' })

export type DataColor = typeof DataColorSchema.infer

export const ColorScaleColorListSchema = type(type(DataColorSchema).array())
  .and(type('2 <= unknown[] <= 3'))
  .configure({ ref: 'ColorScaleColorList' })

export type ColorScaleColorList = typeof ColorScaleColorListSchema.infer

export const ColorFillTypeSchema = type("'DISCRETE' | 'GRADIENT'").configure({
  ref: 'ColorFillType',
})

export type ColorFillType = typeof ColorFillTypeSchema.infer

export const ColorScaleSchema = type({
  Colors: type(ColorScaleColorListSchema).and(
    type('unknown').describe('Determines the list of colors that are applied to the visual.'),
  ),
  ColorFillType: type(ColorFillTypeSchema).and(
    type('unknown').describe('Determines the color fill type.'),
  ),
  'NullValueColor?': type(DataColorSchema).and(
    type('unknown').describe('Determines the color that is applied to null values.'),
  ),
})
  .describe('Determines the color scale that is applied to the visual.')
  .configure({ ref: 'ColorScale' })

export type ColorScale = typeof ColorScaleSchema.infer

export const HeatMapConfigurationSchema = type({
  'FieldWells?': type(HeatMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(HeatMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a heat map.'),
  ),
  'RowLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the row that is displayed in a <code>heat map</code>.',
    ),
  ),
  'ColumnLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The label options of the column that is displayed in a heat map.'),
  ),
  'ColorScale?': type(ColorScaleSchema).and(
    type('unknown').describe(
      'The color options (gradient color, point of divergence) in a heat map.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
})
  .describe('The configuration of a heat map.')
  .configure({ ref: 'HeatMapConfiguration' })

export type HeatMapConfiguration = typeof HeatMapConfigurationSchema.infer

export const HeatMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(HeatMapConfigurationSchema).and(
    type('unknown').describe('The configuration of a heat map.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'HeatMapVisual' })

export type HeatMapVisual = typeof HeatMapVisualSchema.infer

export const TreeMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'TreeMapDimensionFieldList' })

export type TreeMapDimensionFieldList = typeof TreeMapDimensionFieldListSchema.infer

export const TreeMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'TreeMapMeasureFieldList' })

export type TreeMapMeasureFieldList = typeof TreeMapMeasureFieldListSchema.infer

export const TreeMapAggregatedFieldWellsSchema = type({
  'Groups?': type(TreeMapDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a tree map. Values are grouped based on group by fields.',
    ),
  ),
  'Sizes?': type(TreeMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field well of a tree map. Values are aggregated based on group by fields.',
    ),
  ),
  'Colors?': type(TreeMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The color field well of a tree map. Values are grouped by aggregations based on group by fields.',
    ),
  ),
})
  .describe('Aggregated field wells of a tree map.')
  .configure({ ref: 'TreeMapAggregatedFieldWells' })

export type TreeMapAggregatedFieldWells = typeof TreeMapAggregatedFieldWellsSchema.infer

export const TreeMapFieldWellsSchema = type({
  'TreeMapAggregatedFieldWells?': type(TreeMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a tree map.'),
  ),
})
  .describe(
    '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'TreeMapFieldWells' })

export type TreeMapFieldWells = typeof TreeMapFieldWellsSchema.infer

export const TreeMapSortConfigurationSchema = type({
  'TreeMapSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of group by fields.'),
  ),
  'TreeMapGroupItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of groups that are displayed.'),
  ),
})
  .describe('The sort configuration of a tree map.')
  .configure({ ref: 'TreeMapSortConfiguration' })

export type TreeMapSortConfiguration = typeof TreeMapSortConfigurationSchema.infer

export const TreeMapConfigurationSchema = type({
  'FieldWells?': type(TreeMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(TreeMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a tree map.'),
  ),
  'GroupLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) of the groups that are displayed in a tree map.',
    ),
  ),
  'SizeLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) of the sizes that are displayed in a tree map.',
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) for the colors displayed in a tree map.',
    ),
  ),
  'ColorScale?': type(ColorScaleSchema).and(
    type('unknown').describe(
      'The color options (gradient color, point of divergence) of a tree map.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
})
  .describe('The configuration of a tree map.')
  .configure({ ref: 'TreeMapConfiguration' })

export type TreeMapConfiguration = typeof TreeMapConfigurationSchema.infer

export const TreeMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(TreeMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'TreeMapVisual' })

export type TreeMapVisual = typeof TreeMapVisualSchema.infer

export const GeospatialMapAggregatedFieldWellsSchema = type({
  'Geospatial?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The geospatial field wells of a geospatial map. Values are grouped by geospatial fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field wells of a geospatial map. Values are aggregated based on geospatial fields.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The color field wells of a geospatial map.'),
  ),
})
  .describe('The aggregated field wells for a geospatial map.')
  .configure({ ref: 'GeospatialMapAggregatedFieldWells' })

export type GeospatialMapAggregatedFieldWells = typeof GeospatialMapAggregatedFieldWellsSchema.infer

export const GeospatialMapFieldWellsSchema = type({
  'GeospatialMapAggregatedFieldWells?': type(GeospatialMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for a geospatial map.'),
  ),
})
  .describe(
    '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'GeospatialMapFieldWells' })

export type GeospatialMapFieldWells = typeof GeospatialMapFieldWellsSchema.infer

export const LatitudeSchema = type('number >= -90 & number <= 90').configure({ ref: 'Latitude' })

export type Latitude = typeof LatitudeSchema.infer

export const LongitudeSchema = type('number >= -1800 & number <= 1800').configure({
  ref: 'Longitude',
})

export type Longitude = typeof LongitudeSchema.infer

export const GeospatialCoordinateBoundsSchema = type({
  North: type(LatitudeSchema).and(
    type('unknown').describe(
      'The latitude of the north bound of the geospatial coordinate bounds.',
    ),
  ),
  South: type(LatitudeSchema).and(
    type('unknown').describe(
      'The latitude of the south bound of the geospatial coordinate bounds.',
    ),
  ),
  West: type(LongitudeSchema).and(
    type('unknown').describe(
      'The longitude of the west bound of the geospatial coordinate bounds.',
    ),
  ),
  East: type(LongitudeSchema).and(
    type('unknown').describe(
      'The longitude of the east bound of the geospatial coordinate bounds.',
    ),
  ),
})
  .describe('The bound options (north, south, west, east) of the geospatial window options.')
  .configure({ ref: 'GeospatialCoordinateBounds' })

export type GeospatialCoordinateBounds = typeof GeospatialCoordinateBoundsSchema.infer

export const MapZoomModeSchema = type("'AUTO' | 'MANUAL'").configure({ ref: 'MapZoomMode' })

export type MapZoomMode = typeof MapZoomModeSchema.infer

export const GeospatialWindowOptionsSchema = type({
  'Bounds?': type(GeospatialCoordinateBoundsSchema).and(
    type('unknown').describe(
      'The bounds options (north, south, west, east) of the geospatial window options.',
    ),
  ),
  'MapZoomMode?': type(MapZoomModeSchema).and(
    type('unknown').describe('The map zoom modes (manual, auto) of the geospatial window options.'),
  ),
})
  .describe('The window options of the geospatial map visual.')
  .configure({ ref: 'GeospatialWindowOptions' })

export type GeospatialWindowOptions = typeof GeospatialWindowOptionsSchema.infer

export const BaseMapStyleTypeSchema = type(
  "'LIGHT_GRAY' | 'DARK_GRAY' | 'STREET' | 'IMAGERY'",
).configure({ ref: 'BaseMapStyleType' })

export type BaseMapStyleType = typeof BaseMapStyleTypeSchema.infer

export const GeospatialMapStyleOptionsSchema = type({
  'BaseMapStyle?': type(BaseMapStyleTypeSchema).and(
    type('unknown').describe('The base map style of the geospatial map.'),
  ),
})
  .describe('The map style options of the geospatial map.')
  .configure({ ref: 'GeospatialMapStyleOptions' })

export type GeospatialMapStyleOptions = typeof GeospatialMapStyleOptionsSchema.infer

export const GeospatialSelectedPointStyleSchema = type("'POINT' | 'CLUSTER'").configure({
  ref: 'GeospatialSelectedPointStyle',
})

export type GeospatialSelectedPointStyle = typeof GeospatialSelectedPointStyleSchema.infer

export const SimpleClusterMarkerSchema = type({
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The color of the simple cluster marker.'),
  ),
})
  .describe('The simple cluster marker of the cluster marker.')
  .configure({ ref: 'SimpleClusterMarker' })

export type SimpleClusterMarker = typeof SimpleClusterMarkerSchema.infer

export const ClusterMarkerSchema = type({
  'SimpleClusterMarker?': type(SimpleClusterMarkerSchema).and(
    type('unknown').describe('The simple cluster marker of the cluster marker.'),
  ),
})
  .describe('The cluster marker that is a part of the cluster marker configuration.')
  .configure({ ref: 'ClusterMarker' })

export type ClusterMarker = typeof ClusterMarkerSchema.infer

export const ClusterMarkerConfigurationSchema = type({
  'ClusterMarker?': type(ClusterMarkerSchema).and(
    type('unknown').describe(
      'The cluster marker that is a part of the cluster marker configuration',
    ),
  ),
})
  .describe('The cluster marker configuration of the geospatial map selected point style.')
  .configure({ ref: 'ClusterMarkerConfiguration' })

export type ClusterMarkerConfiguration = typeof ClusterMarkerConfigurationSchema.infer

export const GeospatialPointStyleOptionsSchema = type({
  'SelectedPointStyle?': type(GeospatialSelectedPointStyleSchema).and(
    type('unknown').describe('The selected point styles (point, cluster) of the geospatial map.'),
  ),
  'ClusterMarkerConfiguration?': type(ClusterMarkerConfigurationSchema).and(
    type('unknown').describe('The cluster marker configuration of the geospatial point style.'),
  ),
})
  .describe('The point style of the geospatial map.')
  .configure({ ref: 'GeospatialPointStyleOptions' })

export type GeospatialPointStyleOptions = typeof GeospatialPointStyleOptionsSchema.infer

export const GeospatialMapConfigurationSchema = type({
  'FieldWells?': type(GeospatialMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'WindowOptions?': type(GeospatialWindowOptionsSchema).and(
    type('unknown').describe('The window options of the geospatial map.'),
  ),
  'MapStyleOptions?': type(GeospatialMapStyleOptionsSchema).and(
    type('unknown').describe('The map style options of the geospatial map.'),
  ),
  'PointStyleOptions?': type(GeospatialPointStyleOptionsSchema).and(
    type('unknown').describe('The point style options of the geospatial map.'),
  ),
  'VisualPalette?': VisualPaletteSchema,
})
  .describe('The configuration of a <code>GeospatialMapVisual</code>.')
  .configure({ ref: 'GeospatialMapConfiguration' })

export type GeospatialMapConfiguration = typeof GeospatialMapConfigurationSchema.infer

export const GeospatialMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(GeospatialMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'GeospatialMapVisual' })

export type GeospatialMapVisual = typeof GeospatialMapVisualSchema.infer

export const FilledMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'FilledMapDimensionFieldList' })

export type FilledMapDimensionFieldList = typeof FilledMapDimensionFieldListSchema.infer

export const FilledMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'FilledMapMeasureFieldList' })

export type FilledMapMeasureFieldList = typeof FilledMapMeasureFieldListSchema.infer

export const FilledMapAggregatedFieldWellsSchema = type({
  'Geospatial?': type(FilledMapDimensionFieldListSchema).and(
    type('unknown').describe(
      'The aggregated location field well of the filled map. Values are grouped by location fields.',
    ),
  ),
  'Values?': type(FilledMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The aggregated color field well of a filled map. Values are aggregated based on location fields.',
    ),
  ),
})
  .describe('The aggregated field well of the filled map.')
  .configure({ ref: 'FilledMapAggregatedFieldWells' })

export type FilledMapAggregatedFieldWells = typeof FilledMapAggregatedFieldWellsSchema.infer

export const FilledMapFieldWellsSchema = type({
  'FilledMapAggregatedFieldWells?': type(FilledMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well of the filled map.'),
  ),
})
  .describe(
    '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FilledMapFieldWells' })

export type FilledMapFieldWells = typeof FilledMapFieldWellsSchema.infer

export const FilledMapSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the location fields.'),
  ),
})
  .describe('The sort configuration of a <code>FilledMapVisual</code>.')
  .configure({ ref: 'FilledMapSortConfiguration' })

export type FilledMapSortConfiguration = typeof FilledMapSortConfigurationSchema.infer

export const FilledMapConfigurationSchema = type({
  'FieldWells?': type(FilledMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(FilledMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>FilledMapVisual</code>.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'WindowOptions?': type(GeospatialWindowOptionsSchema).and(
    type('unknown').describe('The window options of the filled map visual.'),
  ),
  'MapStyleOptions?': type(GeospatialMapStyleOptionsSchema).and(
    type('unknown').describe('The map style options of the filled map visual.'),
  ),
})
  .describe('The configuration for a <code>FilledMapVisual</code>.')
  .configure({ ref: 'FilledMapConfiguration' })

export type FilledMapConfiguration = typeof FilledMapConfigurationSchema.infer

export const ShapeConditionalFormatSchema = type({
  BackgroundColor: type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting for the shape background color of a filled map visual.',
    ),
  ),
})
  .describe('The shape conditional formatting of a filled map visual.')
  .configure({ ref: 'ShapeConditionalFormat' })

export type ShapeConditionalFormat = typeof ShapeConditionalFormatSchema.infer

export const FilledMapShapeConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the filled map shape.'),
  ),
  'Format?': type(ShapeConditionalFormatSchema).and(
    type('unknown').describe(
      "The conditional formatting that determines the background color of a filled map's shape.",
    ),
  ),
})
  .describe('The conditional formatting that determines the shape of the filled map.')
  .configure({ ref: 'FilledMapShapeConditionalFormatting' })

export type FilledMapShapeConditionalFormatting =
  typeof FilledMapShapeConditionalFormattingSchema.infer

export const FilledMapConditionalFormattingOptionSchema = type({
  Shape: type(FilledMapShapeConditionalFormattingSchema).and(
    type('unknown').describe(
      'The conditional formatting that determines the shape of the filled map.',
    ),
  ),
})
  .describe('Conditional formatting options of a <code>FilledMapVisual</code>.')
  .configure({ ref: 'FilledMapConditionalFormattingOption' })

export type FilledMapConditionalFormattingOption =
  typeof FilledMapConditionalFormattingOptionSchema.infer

export const FilledMapConditionalFormattingOptionListSchema = type(
  type(FilledMapConditionalFormattingOptionSchema).array(),
)
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'FilledMapConditionalFormattingOptionList' })

export type FilledMapConditionalFormattingOptionList =
  typeof FilledMapConditionalFormattingOptionListSchema.infer

export const FilledMapConditionalFormattingSchema = type({
  ConditionalFormattingOptions: type(FilledMapConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options of a <code>FilledMapVisual</code>.'),
  ),
})
  .describe('The conditional formatting of a <code>FilledMapVisual</code>.')
  .configure({ ref: 'FilledMapConditionalFormatting' })

export type FilledMapConditionalFormatting = typeof FilledMapConditionalFormattingSchema.infer

export const FilledMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(FilledMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(FilledMapConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a <code>FilledMapVisual</code>.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'FilledMapVisual' })

export type FilledMapVisual = typeof FilledMapVisualSchema.infer

export const FunnelChartDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'FunnelChartDimensionFieldList' })

export type FunnelChartDimensionFieldList = typeof FunnelChartDimensionFieldListSchema.infer

export const FunnelChartMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'FunnelChartMeasureFieldList' })

export type FunnelChartMeasureFieldList = typeof FunnelChartMeasureFieldListSchema.infer

export const FunnelChartAggregatedFieldWellsSchema = type({
  'Category?': type(FunnelChartDimensionFieldListSchema).and(
    type('unknown').describe(
      'The category field wells of a funnel chart. Values are grouped by category fields.',
    ),
  ),
  'Values?': type(FunnelChartMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a funnel chart. Values are aggregated based on categories.',
    ),
  ),
})
  .describe('The field well configuration of a <code>FunnelChartVisual</code>.')
  .configure({ ref: 'FunnelChartAggregatedFieldWells' })

export type FunnelChartAggregatedFieldWells = typeof FunnelChartAggregatedFieldWellsSchema.infer

export const FunnelChartFieldWellsSchema = type({
  'FunnelChartAggregatedFieldWells?': type(FunnelChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>FunnelChartVisual</code>.'),
  ),
})
  .describe(
    '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FunnelChartFieldWells' })

export type FunnelChartFieldWells = typeof FunnelChartFieldWellsSchema.infer

export const FunnelChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of categories displayed.'),
  ),
})
  .describe('The sort configuration of a <code>FunnelChartVisual</code>.')
  .configure({ ref: 'FunnelChartSortConfiguration' })

export type FunnelChartSortConfiguration = typeof FunnelChartSortConfigurationSchema.infer

export const FunnelChartMeasureDataLabelStyleSchema = type(
  "'VALUE_ONLY' | 'PERCENTAGE_BY_FIRST_STAGE' | 'PERCENTAGE_BY_PREVIOUS_STAGE' | 'VALUE_AND_PERCENTAGE_BY_FIRST_STAGE' | 'VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE'",
).configure({ ref: 'FunnelChartMeasureDataLabelStyle' })

export type FunnelChartMeasureDataLabelStyle = typeof FunnelChartMeasureDataLabelStyleSchema.infer

export const FunnelChartDataLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility option that determines if data labels are displayed.'),
  ),
  'CategoryLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the category labels within the data labels.'),
  ),
  'MeasureLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the measure labels within the data labels.'),
  ),
  'Position?': type(DataLabelPositionSchema).and(
    type('unknown').describe(
      'Determines the positioning of the data label relative to a section of the funnel.',
    ),
  ),
  'LabelFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe(
      '<p>The font configuration for the data labels.</p> <p>Only the <code>FontSize</code> attribute of the font configuration is used for data labels.</p>',
    ),
  ),
  'LabelColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the data label text.'),
  ),
  'MeasureDataLabelStyle?': type(FunnelChartMeasureDataLabelStyleSchema).and(
    type('unknown').describe('Determines the style of the metric labels.'),
  ),
})
  .describe('The options that determine the presentation of the data labels.')
  .configure({ ref: 'FunnelChartDataLabelOptions' })

export type FunnelChartDataLabelOptions = typeof FunnelChartDataLabelOptionsSchema.infer

export const FunnelChartConfigurationSchema = type({
  'FieldWells?': type(FunnelChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'SortConfiguration?': type(FunnelChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the categories that are displayed in a <code>FunnelChartVisual</code>.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options for the values that are displayed in a <code>FunnelChartVisual</code>.',
    ),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'DataLabelOptions?': type(FunnelChartDataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the data labels.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe(
      'The visual palette configuration of a <code>FunnelChartVisual</code>.',
    ),
  ),
})
  .describe('The configuration of a <code>FunnelChartVisual</code>.')
  .configure({ ref: 'FunnelChartConfiguration' })

export type FunnelChartConfiguration = typeof FunnelChartConfigurationSchema.infer

export const FunnelChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(FunnelChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'FunnelChartVisual' })

export type FunnelChartVisual = typeof FunnelChartVisualSchema.infer

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = type({
  'XAxis?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is aggregated by category.</p>',
    ),
  ),
  'YAxis?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is aggregated by category.</p>',
    ),
  ),
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category field well of a scatter plot.'),
  ),
  'Size?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The size field well of a scatter plot.'),
  ),
})
  .describe('The aggregated field well of a scatter plot.')
  .configure({ ref: 'ScatterPlotCategoricallyAggregatedFieldWells' })

export type ScatterPlotCategoricallyAggregatedFieldWells =
  typeof ScatterPlotCategoricallyAggregatedFieldWellsSchema.infer

export const ScatterPlotUnaggregatedFieldWellsSchema = type({
  'XAxis?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is a dimension field and cannot be aggregated.</p>',
    ),
  ),
  'YAxis?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is a dimension field and cannot be aggregated.</p>',
    ),
  ),
  'Size?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The size field well of a scatter plot.'),
  ),
})
  .describe('The unaggregated field wells of a scatter plot.')
  .configure({ ref: 'ScatterPlotUnaggregatedFieldWells' })

export type ScatterPlotUnaggregatedFieldWells = typeof ScatterPlotUnaggregatedFieldWellsSchema.infer

export const ScatterPlotFieldWellsSchema = type({
  'ScatterPlotCategoricallyAggregatedFieldWells?': type(
    ScatterPlotCategoricallyAggregatedFieldWellsSchema,
  ).and(
    type('unknown').describe(
      'The aggregated field wells of a scatter plot. Scatter plots that have a field in the category (group/color) field will have aggregated field wells. The x and y-axes of these scatter plots are aggregated by category.',
    ),
  ),
  'ScatterPlotUnaggregatedFieldWells?': type(ScatterPlotUnaggregatedFieldWellsSchema).and(
    type('unknown').describe(
      'The unaggregated field wells of a scatter plot. Scatter plots without a category field well have unaggregated field wells. The x and y-axes of these scatter plots are unaggregated.',
    ),
  ),
})
  .describe(
    '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ScatterPlotFieldWells' })

export type ScatterPlotFieldWells = typeof ScatterPlotFieldWellsSchema.infer

export const ScatterPlotConfigurationSchema = type({
  'FieldWells?': type(ScatterPlotFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's x-axis.",
    ),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of the scatter plot's x-axis.",
    ),
  ),
  'YAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's y-axis.",
    ),
  ),
  'YAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of the scatter plot's y-axis.",
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
})
  .describe('The configuration of a scatter plot.')
  .configure({ ref: 'ScatterPlotConfiguration' })

export type ScatterPlotConfiguration = typeof ScatterPlotConfigurationSchema.infer

export const ScatterPlotVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(ScatterPlotConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'ScatterPlotVisual' })

export type ScatterPlotVisual = typeof ScatterPlotVisualSchema.infer

export const ComboChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The aggregated category field wells of a combo chart.'),
  ),
  'BarValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The aggregated <code>BarValues</code> field well of a combo chart.'),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The aggregated colors field well of a combo chart.'),
  ),
  'LineValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The aggregated <code>LineValues</code> field well of a combo chart.'),
  ),
})
  .describe('The aggregated field wells of a combo chart.')
  .configure({ ref: 'ComboChartAggregatedFieldWells' })

export type ComboChartAggregatedFieldWells = typeof ComboChartAggregatedFieldWellsSchema.infer

export const ComboChartFieldWellsSchema = type({
  'ComboChartAggregatedFieldWells?': type(ComboChartAggregatedFieldWellsSchema).and(
    type('unknown').describe(
      'The aggregated field wells of a combo chart. Combo charts only have aggregated field wells. Columns in a combo chart are aggregated by category.',
    ),
  ),
})
  .describe(
    '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ComboChartFieldWells' })

export type ComboChartFieldWells = typeof ComboChartFieldWellsSchema.infer

export const ComboChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category field well in a combo chart.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The item limit configuration for the category field well of a combo chart.',
    ),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the color field well in a combo chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The item limit configuration of the color field well in a combo chart.',
    ),
  ),
})
  .describe('The sort configuration of a <code>ComboChartVisual</code>.')
  .configure({ ref: 'ComboChartSortConfiguration' })

export type ComboChartSortConfiguration = typeof ComboChartSortConfigurationSchema.infer

export const ComboChartConfigurationSchema = type({
  'FieldWells?': type(ComboChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(ComboChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>ComboChartVisual</code>.'),
  ),
  'BarsArrangement?': type(BarsArrangementSchema).and(
    type('unknown').describe(
      '<p>Determines the bar arrangement in a combo chart. The following are valid values in this structure:</p> <ul> <li> <p> <code>CLUSTERED</code>: For clustered bar combo charts.</p> </li> <li> <p> <code>STACKED</code>: For stacked bar combo charts.</p> </li> <li> <p> <code>STACKED_PERCENT</code>: Do not use. If you use this value, the operation returns a validation error.</p> </li> </ul>',
    ),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The category axis of a combo chart.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility, and sort icon visibility) of a combo chart category (group/color) field well.',
    ),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of a combo chart's primary y-axis (bar) field well.",
    ),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's primary y-axis (bar) field well.",
    ),
  ),
  'SecondaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, axis step) of a combo chart's secondary y-axis (line) field well.",
    ),
  ),
  'SecondaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's secondary y-axis(line) field well.",
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's color field well.",
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'BarDataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a bar in a combo chart.</p>',
    ),
  ),
  'LineDataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a line in a combo chart.</p>',
    ),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
})
  .describe('The configuration of a <code>ComboChartVisual</code>.')
  .configure({ ref: 'ComboChartConfiguration' })

export type ComboChartConfiguration = typeof ComboChartConfigurationSchema.infer

export const ComboChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(ComboChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'ComboChartVisual' })

export type ComboChartVisual = typeof ComboChartVisualSchema.infer

export const BoxPlotDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'BoxPlotDimensionFieldList' })

export type BoxPlotDimensionFieldList = typeof BoxPlotDimensionFieldListSchema.infer

export const BoxPlotMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 5'))
  .configure({ ref: 'BoxPlotMeasureFieldList' })

export type BoxPlotMeasureFieldList = typeof BoxPlotMeasureFieldListSchema.infer

export const BoxPlotAggregatedFieldWellsSchema = type({
  'GroupBy?': type(BoxPlotDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a box plot chart. Values are grouped based on group by fields.',
    ),
  ),
  'Values?': type(BoxPlotMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field well of a box plot chart. Values are aggregated based on group by fields.',
    ),
  ),
})
  .describe('The aggregated field well for a box plot.')
  .configure({ ref: 'BoxPlotAggregatedFieldWells' })

export type BoxPlotAggregatedFieldWells = typeof BoxPlotAggregatedFieldWellsSchema.infer

export const BoxPlotFieldWellsSchema = type({
  'BoxPlotAggregatedFieldWells?': type(BoxPlotAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a box plot.'),
  ),
})
  .describe(
    '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'BoxPlotFieldWells' })

export type BoxPlotFieldWells = typeof BoxPlotFieldWellsSchema.infer

export const BoxPlotSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of a group by fields.'),
  ),
  'PaginationConfiguration?': type(PaginationConfigurationSchema).and(
    type('unknown').describe('The pagination configuration of a table visual or box plot.'),
  ),
})
  .describe('The sort configuration of a <code>BoxPlotVisual</code>.')
  .configure({ ref: 'BoxPlotSortConfiguration' })

export type BoxPlotSortConfiguration = typeof BoxPlotSortConfigurationSchema.infer

export const BoxPlotFillStyleSchema = type("'SOLID' | 'TRANSPARENT'").configure({
  ref: 'BoxPlotFillStyle',
})

export type BoxPlotFillStyle = typeof BoxPlotFillStyleSchema.infer

export const BoxPlotStyleOptionsSchema = type({
  'FillStyle?': type(BoxPlotFillStyleSchema).and(
    type('unknown').describe('The fill styles (solid, transparent) of the box plot.'),
  ),
})
  .describe('The style options of the box plot.')
  .configure({ ref: 'BoxPlotStyleOptions' })

export type BoxPlotStyleOptions = typeof BoxPlotStyleOptionsSchema.infer

export const BoxPlotOptionsSchema = type({
  'StyleOptions?': type(BoxPlotStyleOptionsSchema).and(
    type('unknown').describe('The style options of the box plot.'),
  ),
  'OutlierVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the outlier in a box plot.'),
  ),
  'AllDataPointsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of all data points of the box plot.'),
  ),
})
  .describe('The options of a box plot visual.')
  .configure({ ref: 'BoxPlotOptions' })

export type BoxPlotOptions = typeof BoxPlotOptionsSchema.infer

export const BoxPlotChartConfigurationSchema = type({
  'FieldWells?': type(BoxPlotFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(BoxPlotSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>BoxPlotVisual</code>.'),
  ),
  'BoxPlotOptions?': type(BoxPlotOptionsSchema).and(
    type('unknown').describe('The box plot chart options for a box plot visual'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) of a box plot category.',
    ),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort Icon visibility) of a box plot category.',
    ),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) of a box plot category.',
    ),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) of a box plot value.',
    ),
  ),
  'Legend?': LegendOptionsSchema,
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
})
  .describe('The configuration of a <code>BoxPlotVisual</code>.')
  .configure({ ref: 'BoxPlotChartConfiguration' })

export type BoxPlotChartConfiguration = typeof BoxPlotChartConfigurationSchema.infer

export const BoxPlotVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(BoxPlotChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'BoxPlotVisual' })

export type BoxPlotVisual = typeof BoxPlotVisualSchema.infer

export const WaterfallChartAggregatedFieldWellsSchema = type({
  'Categories?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category field wells of a waterfall visual.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a waterfall visual.'),
  ),
  'Breakdowns?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The breakdown field wells of a waterfall visual.'),
  ),
})
  .describe('The field well configuration of a waterfall visual.')
  .configure({ ref: 'WaterfallChartAggregatedFieldWells' })

export type WaterfallChartAggregatedFieldWells =
  typeof WaterfallChartAggregatedFieldWellsSchema.infer

export const WaterfallChartFieldWellsSchema = type({
  'WaterfallChartAggregatedFieldWells?': type(WaterfallChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a waterfall visual.'),
  ),
})
  .describe('The field well configuration of a waterfall visual.')
  .configure({ ref: 'WaterfallChartFieldWells' })

export type WaterfallChartFieldWells = typeof WaterfallChartFieldWellsSchema.infer

export const WaterfallChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'BreakdownItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of bar groups that are displayed.'),
  ),
})
  .describe('The sort configuration of a waterfall visual.')
  .configure({ ref: 'WaterfallChartSortConfiguration' })

export type WaterfallChartSortConfiguration = typeof WaterfallChartSortConfigurationSchema.infer

export const WaterfallChartOptionsSchema = type({
  'TotalBarLabel?': type(StringSchema).and(
    type('unknown').describe('This option determines the total bar label of a waterfall visual.'),
  ),
})
  .describe('The options that determine the presentation of a waterfall visual.')
  .configure({ ref: 'WaterfallChartOptions' })

export type WaterfallChartOptions = typeof WaterfallChartOptionsSchema.infer

export const WaterfallChartConfigurationSchema = type({
  'FieldWells?': type(WaterfallChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a waterfall visual.'),
  ),
  'SortConfiguration?': type(WaterfallChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a waterfall visual.'),
  ),
  'WaterfallChartOptions?': type(WaterfallChartOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of a waterfall visual.'),
  ),
  'CategoryAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the category axis label.',
    ),
  ),
  'CategoryAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the category axis.'),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis label.'),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend configuration of a waterfall visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a waterfall visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a waterfall visual.'),
  ),
})
  .describe('The configuration for a waterfall visual.')
  .configure({ ref: 'WaterfallChartConfiguration' })

export type WaterfallChartConfiguration = typeof WaterfallChartConfigurationSchema.infer

export const WaterfallVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(WaterfallChartConfigurationSchema).and(
    type('unknown').describe('The configuration for a waterfall visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'WaterfallVisual' })

export type WaterfallVisual = typeof WaterfallVisualSchema.infer

export const HistogramMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'HistogramMeasureFieldList' })

export type HistogramMeasureFieldList = typeof HistogramMeasureFieldListSchema.infer

export const HistogramAggregatedFieldWellsSchema = type({
  'Values?': type(HistogramMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a histogram. Values are aggregated by <code>COUNT</code> or <code>DISTINCT_COUNT</code>.',
    ),
  ),
})
  .describe('The field well configuration of a histogram.')
  .configure({ ref: 'HistogramAggregatedFieldWells' })

export type HistogramAggregatedFieldWells = typeof HistogramAggregatedFieldWellsSchema.infer

export const HistogramFieldWellsSchema = type({
  'HistogramAggregatedFieldWells?': type(HistogramAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a histogram.'),
  ),
})
  .describe('The field well configuration of a histogram.')
  .configure({ ref: 'HistogramFieldWells' })

export type HistogramFieldWells = typeof HistogramFieldWellsSchema.infer

export const HistogramBinTypeSchema = type("'BIN_COUNT' | 'BIN_WIDTH'").configure({
  ref: 'HistogramBinType',
})

export type HistogramBinType = typeof HistogramBinTypeSchema.infer

export const BinCountValueSchema = type('number.integer >= 0').configure({ ref: 'BinCountValue' })

export type BinCountValue = typeof BinCountValueSchema.infer

export const BinCountOptionsSchema = type({
  'Value?': type(BinCountValueSchema).and(
    type('unknown').describe('The options that determine the bin count value.'),
  ),
})
  .describe('The options that determine the bin count of a histogram.')
  .configure({ ref: 'BinCountOptions' })

export type BinCountOptions = typeof BinCountOptionsSchema.infer

export const BinWidthValueSchema = type('number >= 0').configure({ ref: 'BinWidthValue' })

export type BinWidthValue = typeof BinWidthValueSchema.infer

export const BinCountLimitSchema = type('number.integer >= 0 & number.integer <= 1000').configure({
  ref: 'BinCountLimit',
})

export type BinCountLimit = typeof BinCountLimitSchema.infer

export const BinWidthOptionsSchema = type({
  'Value?': type(BinWidthValueSchema).and(
    type('unknown').describe('The options that determine the bin width value.'),
  ),
  'BinCountLimit?': type(BinCountLimitSchema).and(
    type('unknown').describe('The options that determine the bin count limit.'),
  ),
})
  .describe('The options that determine the bin width of a histogram.')
  .configure({ ref: 'BinWidthOptions' })

export type BinWidthOptions = typeof BinWidthOptionsSchema.infer

export const HistogramBinOptionsSchema = type({
  'SelectedBinType?': type(HistogramBinTypeSchema).and(
    type('unknown').describe('The options that determine the selected bin type.'),
  ),
  'BinCount?': type(BinCountOptionsSchema).and(
    type('unknown').describe('The options that determine the bin count of a histogram.'),
  ),
  'BinWidth?': type(BinWidthOptionsSchema).and(
    type('unknown').describe('The options that determine the bin width of a histogram.'),
  ),
  'StartValue?': type(DoubleSchema).and(
    type('unknown').describe('The options that determine the bin start value.'),
  ),
})
  .describe('The options that determine the presentation of histogram bins.')
  .configure({ ref: 'HistogramBinOptions' })

export type HistogramBinOptions = typeof HistogramBinOptionsSchema.infer

export const HistogramConfigurationSchema = type({
  'FieldWells?': type(HistogramFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a histogram.'),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis label.'),
  ),
  'YAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis.'),
  ),
  'BinOptions?': type(HistogramBinOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of histogram bins.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a histogram.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a histogram.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a histogram.'),
  ),
})
  .describe('The configuration for a <code>HistogramVisual</code>.')
  .configure({ ref: 'HistogramConfiguration' })

export type HistogramConfiguration = typeof HistogramConfigurationSchema.infer

export const HistogramVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(HistogramConfigurationSchema).and(
    type('unknown').describe('The configuration for a <code>HistogramVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'HistogramVisual' })

export type HistogramVisual = typeof HistogramVisualSchema.infer

export const WordCloudDimensionFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'WordCloudDimensionFieldList' })

export type WordCloudDimensionFieldList = typeof WordCloudDimensionFieldListSchema.infer

export const WordCloudMeasureFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'WordCloudMeasureFieldList' })

export type WordCloudMeasureFieldList = typeof WordCloudMeasureFieldListSchema.infer

export const WordCloudAggregatedFieldWellsSchema = type({
  'GroupBy?': type(WordCloudDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a word cloud. Values are grouped by group by fields.',
    ),
  ),
  'Size?': type(WordCloudMeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field well of a word cloud. Values are aggregated based on group by fields.',
    ),
  ),
})
  .describe('The aggregated field wells of a word cloud.')
  .configure({ ref: 'WordCloudAggregatedFieldWells' })

export type WordCloudAggregatedFieldWells = typeof WordCloudAggregatedFieldWellsSchema.infer

export const WordCloudFieldWellsSchema = type({
  'WordCloudAggregatedFieldWells?': type(WordCloudAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a word cloud.'),
  ),
})
  .describe(
    '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'WordCloudFieldWells' })

export type WordCloudFieldWells = typeof WordCloudFieldWellsSchema.infer

export const WordCloudSortConfigurationSchema = type({
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of groups that are displayed in a word cloud.',
    ),
  ),
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of group by fields.'),
  ),
})
  .describe('The sort configuration of a word cloud visual.')
  .configure({ ref: 'WordCloudSortConfiguration' })

export type WordCloudSortConfiguration = typeof WordCloudSortConfigurationSchema.infer

export const WordCloudWordOrientationSchema = type(
  "'HORIZONTAL' | 'HORIZONTAL_AND_VERTICAL'",
).configure({ ref: 'WordCloudWordOrientation' })

export type WordCloudWordOrientation = typeof WordCloudWordOrientationSchema.infer

export const WordCloudWordScalingSchema = type("'EMPHASIZE' | 'NORMAL'").configure({
  ref: 'WordCloudWordScaling',
})

export type WordCloudWordScaling = typeof WordCloudWordScalingSchema.infer

export const WordCloudCloudLayoutSchema = type("'FLUID' | 'NORMAL'").configure({
  ref: 'WordCloudCloudLayout',
})

export type WordCloudCloudLayout = typeof WordCloudCloudLayoutSchema.infer

export const WordCloudWordCasingSchema = type("'LOWER_CASE' | 'EXISTING_CASE'").configure({
  ref: 'WordCloudWordCasing',
})

export type WordCloudWordCasing = typeof WordCloudWordCasingSchema.infer

export const WordCloudWordPaddingSchema = type("'NONE' | 'SMALL' | 'MEDIUM' | 'LARGE'").configure({
  ref: 'WordCloudWordPadding',
})

export type WordCloudWordPadding = typeof WordCloudWordPaddingSchema.infer

export const WordCloudMaximumStringLengthSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'WordCloudMaximumStringLength' })

export type WordCloudMaximumStringLength = typeof WordCloudMaximumStringLengthSchema.infer

export const WordCloudOptionsSchema = type({
  'WordOrientation?': type(WordCloudWordOrientationSchema).and(
    type('unknown').describe(
      'The word orientation options (horizontal, horizontal_and_vertical) for the words in a word cloud.',
    ),
  ),
  'WordScaling?': type(WordCloudWordScalingSchema).and(
    type('unknown').describe(
      'The word scaling options (emphasize, normal) for the words in a word cloud.',
    ),
  ),
  'CloudLayout?': type(WordCloudCloudLayoutSchema).and(
    type('unknown').describe('The cloud layout options (fluid, normal) of a word cloud.'),
  ),
  'WordCasing?': type(WordCloudWordCasingSchema).and(
    type('unknown').describe(
      'The word casing options (lower_case, existing_case) for the words in a word cloud.',
    ),
  ),
  'WordPadding?': type(WordCloudWordPaddingSchema).and(
    type('unknown').describe(
      'The word padding options (none, small, medium, large) for the words in a word cloud.',
    ),
  ),
  'MaximumStringLength?': type(WordCloudMaximumStringLengthSchema).and(
    type('unknown').describe('The length limit of each word from 1-100.'),
  ),
})
  .describe('The word cloud options for a word cloud visual.')
  .configure({ ref: 'WordCloudOptions' })

export type WordCloudOptions = typeof WordCloudOptionsSchema.infer

export const WordCloudChartConfigurationSchema = type({
  'FieldWells?': type(WordCloudFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(WordCloudSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a word cloud visual.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility, and sort icon visibility) for the word cloud category.',
    ),
  ),
  'WordCloudOptions?': type(WordCloudOptionsSchema).and(
    type('unknown').describe('The options for a word cloud visual.'),
  ),
})
  .describe('The configuration of a word cloud visual.')
  .configure({ ref: 'WordCloudChartConfiguration' })

export type WordCloudChartConfiguration = typeof WordCloudChartConfigurationSchema.infer

export const WordCloudVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(WordCloudChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe(
    '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'WordCloudVisual' })

export type WordCloudVisual = typeof WordCloudVisualSchema.infer

export const TopBottomRankedComputationResultSizeSchema = type(
  'number.integer >= 1 & number.integer <= 20',
).configure({ ref: 'TopBottomRankedComputationResultSize' })

export type TopBottomRankedComputationResultSize =
  typeof TopBottomRankedComputationResultSizeSchema.infer

export const TopBottomComputationTypeSchema = type("'TOP' | 'BOTTOM'").configure({
  ref: 'TopBottomComputationType',
})

export type TopBottomComputationType = typeof TopBottomComputationTypeSchema.infer

export const TopBottomRankedComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'ResultSize?': type(TopBottomRankedComputationResultSizeSchema).and(
    type('unknown').describe('The result size of a top and bottom ranked computation.'),
  ),
  Type: type(TopBottomComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The computation type. Choose one of the following options:</p> <ul> <li> <p>TOP: A top ranked computation.</p> </li> <li> <p>BOTTOM: A bottom ranked computation.</p> </li> </ul>',
    ),
  ),
})
  .describe('The top ranked and bottom ranked computation configuration.')
  .configure({ ref: 'TopBottomRankedComputation' })

export type TopBottomRankedComputation = typeof TopBottomRankedComputationSchema.infer

export const TopBottomMoversComputationMoverSizeSchema = type(
  'number.integer >= 1 & number.integer <= 20',
).configure({ ref: 'TopBottomMoversComputationMoverSize' })

export type TopBottomMoversComputationMoverSize =
  typeof TopBottomMoversComputationMoverSizeSchema.infer

export const TopBottomSortOrderSchema = type(
  "'PERCENT_DIFFERENCE' | 'ABSOLUTE_DIFFERENCE'",
).configure({ ref: 'TopBottomSortOrder' })

export type TopBottomSortOrder = typeof TopBottomSortOrderSchema.infer

export const TopBottomMoversComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'MoverSize?': type(TopBottomMoversComputationMoverSizeSchema).and(
    type('unknown').describe('The mover size setup of the top and bottom movers computation.'),
  ),
  'SortOrder?': type(TopBottomSortOrderSchema).and(
    type('unknown').describe('The sort order setup of the top and bottom movers computation.'),
  ),
  Type: type(TopBottomComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The computation type. Choose from the following options:</p> <ul> <li> <p>TOP: Top movers computation.</p> </li> <li> <p>BOTTOM: Bottom movers computation.</p> </li> </ul>',
    ),
  ),
})
  .describe('The top movers and bottom movers computation setup.')
  .configure({ ref: 'TopBottomMoversComputation' })

export type TopBottomMoversComputation = typeof TopBottomMoversComputationSchema.infer

export const TotalAggregationComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Value: type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
})
  .describe('The total aggregation computation configuration.')
  .configure({ ref: 'TotalAggregationComputation' })

export type TotalAggregationComputation = typeof TotalAggregationComputationSchema.infer

export const MaximumMinimumComputationTypeSchema = type("'MAXIMUM' | 'MINIMUM'").configure({
  ref: 'MaximumMinimumComputationType',
})

export type MaximumMinimumComputationType = typeof MaximumMinimumComputationTypeSchema.infer

export const MaximumMinimumComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  Type: type(MaximumMinimumComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of computation. Choose one of the following options:</p> <ul> <li> <p>MAXIMUM: A maximum computation.</p> </li> <li> <p>MINIMUM: A minimum computation.</p> </li> </ul>',
    ),
  ),
})
  .describe('The maximum and minimum computation configuration.')
  .configure({ ref: 'MaximumMinimumComputation' })

export type MaximumMinimumComputation = typeof MaximumMinimumComputationSchema.infer

export const MetricComparisonComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  FromValue: type(MeasureFieldSchema).and(
    type('unknown').describe('The field that is used in a metric comparison from value setup.'),
  ),
  TargetValue: type(MeasureFieldSchema).and(
    type('unknown').describe('The field that is used in a metric comparison to value setup.'),
  ),
})
  .describe('The metric comparison computation configuration.')
  .configure({ ref: 'MetricComparisonComputation' })

export type MetricComparisonComputation = typeof MetricComparisonComputationSchema.infer

export const PeriodOverPeriodComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
})
  .describe('The period over period computation configuration.')
  .configure({ ref: 'PeriodOverPeriodComputation' })

export type PeriodOverPeriodComputation = typeof PeriodOverPeriodComputationSchema.infer

export const PeriodToDateComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodTimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      '<p>The time granularity setup of period to date computation. Choose from the following options:</p> <ul> <li> <p>YEAR: Year to date.</p> </li> <li> <p>MONTH: Month to date.</p> </li> </ul>',
    ),
  ),
})
  .describe('The period to date computation configuration.')
  .configure({ ref: 'PeriodToDateComputation' })

export type PeriodToDateComputation = typeof PeriodToDateComputationSchema.infer

export const GrowthRatePeriodSizeSchema = type(
  'number.integer >= 2 & number.integer <= 52',
).configure({ ref: 'GrowthRatePeriodSize' })

export type GrowthRatePeriodSize = typeof GrowthRatePeriodSizeSchema.infer

export const GrowthRateComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodSize?': type(GrowthRatePeriodSizeSchema).and(
    type('unknown').describe('The period size setup of a growth rate computation.'),
  ),
})
  .describe('The growth rate computation configuration.')
  .configure({ ref: 'GrowthRateComputation' })

export type GrowthRateComputation = typeof GrowthRateComputationSchema.infer

export const UniqueValuesComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
})
  .describe('The unique values computation configuration.')
  .configure({ ref: 'UniqueValuesComputation' })

export type UniqueValuesComputation = typeof UniqueValuesComputationSchema.infer

export const ForecastComputationSeasonalitySchema = type("'AUTOMATIC' | 'CUSTOM'").configure({
  ref: 'ForecastComputationSeasonality',
})

export type ForecastComputationSeasonality = typeof ForecastComputationSeasonalitySchema.infer

export const ForecastComputationCustomSeasonalityValueSchema = type(
  'number.integer >= 1 & number.integer <= 180',
).configure({ ref: 'ForecastComputationCustomSeasonalityValue' })

export type ForecastComputationCustomSeasonalityValue =
  typeof ForecastComputationCustomSeasonalityValueSchema.infer

export const ForecastComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodsForward?': type(PeriodsForwardSchema).and(
    type('unknown').describe('The periods forward setup of a forecast computation.'),
  ),
  'PeriodsBackward?': type(PeriodsBackwardSchema).and(
    type('unknown').describe('The periods backward setup of a forecast computation.'),
  ),
  'UpperBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The upper boundary setup of a forecast computation.'),
  ),
  'LowerBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The lower boundary setup of a forecast computation.'),
  ),
  'PredictionInterval?': type(PredictionIntervalSchema).and(
    type('unknown').describe('The prediction interval setup of a forecast computation.'),
  ),
  'Seasonality?': type(ForecastComputationSeasonalitySchema).and(
    type('unknown').describe(
      '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> </p> </li> <li> <p> <code>CUSTOM</code>: Checks the custom seasonality value.</p> </li> </ul>',
    ),
  ),
  'CustomSeasonalityValue?': type(ForecastComputationCustomSeasonalityValueSchema).and(
    type('unknown').describe('The custom seasonality value setup of a forecast computation.'),
  ),
})
  .describe('The forecast computation configuration.')
  .configure({ ref: 'ForecastComputation' })

export type ForecastComputation = typeof ForecastComputationSchema.infer

export const ComputationSchema = type({
  'TopBottomRanked?': type(TopBottomRankedComputationSchema).and(
    type('unknown').describe('The top ranked and bottom ranked computation configuration.'),
  ),
  'TopBottomMovers?': type(TopBottomMoversComputationSchema).and(
    type('unknown').describe('The top movers and bottom movers computation configuration.'),
  ),
  'TotalAggregation?': type(TotalAggregationComputationSchema).and(
    type('unknown').describe('The total aggregation computation configuration.'),
  ),
  'MaximumMinimum?': type(MaximumMinimumComputationSchema).and(
    type('unknown').describe('The maximum and minimum computation configuration.'),
  ),
  'MetricComparison?': type(MetricComparisonComputationSchema).and(
    type('unknown').describe('The metric comparison computation configuration.'),
  ),
  'PeriodOverPeriod?': type(PeriodOverPeriodComputationSchema).and(
    type('unknown').describe('The period over period computation configuration.'),
  ),
  'PeriodToDate?': type(PeriodToDateComputationSchema).and(
    type('unknown').describe(
      'The period to <code>DataSetIdentifier</code> computation configuration.',
    ),
  ),
  'GrowthRate?': type(GrowthRateComputationSchema).and(
    type('unknown').describe('The growth rate computation configuration.'),
  ),
  'UniqueValues?': type(UniqueValuesComputationSchema).and(
    type('unknown').describe('The unique values computation configuration.'),
  ),
  'Forecast?': type(ForecastComputationSchema).and(
    type('unknown').describe('The forecast computation configuration.'),
  ),
})
  .describe(
    '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'Computation' })

export type Computation = typeof ComputationSchema.infer

export const ComputationListSchema = type(type(ComputationSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ComputationList' })

export type ComputationList = typeof ComputationListSchema.infer

export const NarrativeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 150000 || ctx.mustBe('at most 150000 characters'))
  .configure({ ref: 'NarrativeString' })

export type NarrativeString = typeof NarrativeStringSchema.infer

export const CustomNarrativeOptionsSchema = type({
  Narrative: type(NarrativeStringSchema).and(
    type('unknown').describe('The string input of custom narrative.'),
  ),
})
  .describe('The custom narrative options.')
  .configure({ ref: 'CustomNarrativeOptions' })

export type CustomNarrativeOptions = typeof CustomNarrativeOptionsSchema.infer

export const InsightConfigurationSchema = type({
  'Computations?': type(ComputationListSchema).and(
    type('unknown').describe('The computations configurations of the insight visual'),
  ),
  'CustomNarrative?': type(CustomNarrativeOptionsSchema).and(
    type('unknown').describe('The custom narrative of the insight visual.'),
  ),
})
  .describe('The configuration of an insight visual.')
  .configure({ ref: 'InsightConfiguration' })

export type InsightConfiguration = typeof InsightConfigurationSchema.infer

export const InsightVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'InsightConfiguration?': type(InsightConfigurationSchema).and(
    type('unknown').describe('The configuration of an insight visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The dataset that is used in the insight visual.'),
  ),
})
  .describe(
    '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'InsightVisual' })

export type InsightVisual = typeof InsightVisualSchema.infer

export const SankeyDiagramAggregatedFieldWellsSchema = type({
  'Source?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The source field wells of a sankey diagram.'),
  ),
  'Destination?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The destination field wells of a sankey diagram.'),
  ),
  'Weight?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The weight field wells of a sankey diagram.'),
  ),
})
  .describe('The field well configuration of a sankey diagram.')
  .configure({ ref: 'SankeyDiagramAggregatedFieldWells' })

export type SankeyDiagramAggregatedFieldWells = typeof SankeyDiagramAggregatedFieldWellsSchema.infer

export const SankeyDiagramFieldWellsSchema = type({
  'SankeyDiagramAggregatedFieldWells?': type(SankeyDiagramAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a sankey diagram.'),
  ),
})
  .describe('The field well configuration of a sankey diagram.')
  .configure({ ref: 'SankeyDiagramFieldWells' })

export type SankeyDiagramFieldWells = typeof SankeyDiagramFieldWellsSchema.infer

export const SankeyDiagramSortConfigurationSchema = type({
  'WeightSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the weight fields.'),
  ),
  'SourceItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of source nodes that are displayed in a sankey diagram.',
    ),
  ),
  'DestinationItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of destination nodes that are displayed in a sankey diagram.',
    ),
  ),
})
  .describe('The sort configuration of a sankey diagram.')
  .configure({ ref: 'SankeyDiagramSortConfiguration' })

export type SankeyDiagramSortConfiguration = typeof SankeyDiagramSortConfigurationSchema.infer

export const SankeyDiagramChartConfigurationSchema = type({
  'FieldWells?': type(SankeyDiagramFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a sankey diagram.'),
  ),
  'SortConfiguration?': type(SankeyDiagramSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a sankey diagram.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a sankey diagram.'),
  ),
})
  .describe('The configuration of a sankey diagram.')
  .configure({ ref: 'SankeyDiagramChartConfiguration' })

export type SankeyDiagramChartConfiguration = typeof SankeyDiagramChartConfigurationSchema.infer

export const SankeyDiagramVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(SankeyDiagramChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a sankey diagram.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'SankeyDiagramVisual' })

export type SankeyDiagramVisual = typeof SankeyDiagramVisualSchema.infer

export const CustomContentTypeSchema = type("'IMAGE' | 'OTHER_EMBEDDED_CONTENT'").configure({
  ref: 'CustomContentType',
})

export type CustomContentType = typeof CustomContentTypeSchema.infer

export const CustomContentImageScalingConfigurationSchema = type(
  "'FIT_TO_HEIGHT' | 'FIT_TO_WIDTH' | 'DO_NOT_SCALE' | 'SCALE_TO_VISUAL'",
).configure({ ref: 'CustomContentImageScalingConfiguration' })

export type CustomContentImageScalingConfiguration =
  typeof CustomContentImageScalingConfigurationSchema.infer

export const CustomContentConfigurationSchema = type({
  'ContentUrl?': type(URLOperationTemplateSchema).and(
    type('unknown').describe(
      'The input URL that links to the custom content that you want in the custom visual.',
    ),
  ),
  'ContentType?': type(CustomContentTypeSchema).and(
    type('unknown').describe(
      'The content type of the custom content visual. You can use this to have the visual render as an image.',
    ),
  ),
  'ImageScaling?': type(CustomContentImageScalingConfigurationSchema).and(
    type('unknown').describe(
      "The sizing options for the size of the custom content visual. This structure is required when the <code>ContentType</code> of the visual is <code>'IMAGE'</code>.",
    ),
  ),
})
  .describe('The configuration of a <code>CustomContentVisual</code>.')
  .configure({ ref: 'CustomContentConfiguration' })

export type CustomContentConfiguration = typeof CustomContentConfigurationSchema.infer

export const CustomContentVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(CustomContentConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>CustomContentVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe(
      "The dataset that is used to create the custom content visual. You can't create a visual without a dataset.",
    ),
  ),
})
  .describe(
    '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'CustomContentVisual' })

export type CustomContentVisual = typeof CustomContentVisualSchema.infer

export const EmptyVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe(
      'The data set that is used in the empty visual. Every visual requires a dataset to render.',
    ),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
})
  .describe(
    '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
  )
  .configure({ ref: 'EmptyVisual' })

export type EmptyVisual = typeof EmptyVisualSchema.infer

export const RadarChartCategoryFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'RadarChartCategoryFieldList' })

export type RadarChartCategoryFieldList = typeof RadarChartCategoryFieldListSchema.infer

export const RadarChartColorFieldListSchema = type(type(DimensionFieldSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'RadarChartColorFieldList' })

export type RadarChartColorFieldList = typeof RadarChartColorFieldListSchema.infer

export const RadarChartValuesFieldListSchema = type(type(MeasureFieldSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'RadarChartValuesFieldList' })

export type RadarChartValuesFieldList = typeof RadarChartValuesFieldListSchema.infer

export const RadarChartAggregatedFieldWellsSchema = type({
  'Category?': type(RadarChartCategoryFieldListSchema).and(
    type('unknown').describe('The aggregated field well categories of a radar chart.'),
  ),
  'Color?': type(RadarChartColorFieldListSchema).and(
    type('unknown').describe(
      'The color that are assigned to the aggregated field wells of a radar chart.',
    ),
  ),
  'Values?': type(RadarChartValuesFieldListSchema).and(
    type('unknown').describe(
      'The values that are assigned to the aggregated field wells of a radar chart.',
    ),
  ),
})
  .describe('The aggregated field well configuration of a <code>RadarChartVisual</code>.')
  .configure({ ref: 'RadarChartAggregatedFieldWells' })

export type RadarChartAggregatedFieldWells = typeof RadarChartAggregatedFieldWellsSchema.infer

export const RadarChartFieldWellsSchema = type({
  'RadarChartAggregatedFieldWells?': type(RadarChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a radar chart visual.'),
  ),
})
  .describe('The field wells of a radar chart visual.')
  .configure({ ref: 'RadarChartFieldWells' })

export type RadarChartFieldWells = typeof RadarChartFieldWellsSchema.infer

export const RadarChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The category sort options of a radar chart.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The category items limit for a radar chart.'),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The color sort configuration of a radar chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The color items limit of a radar chart.'),
  ),
})
  .describe('The sort configuration of a <code>RadarChartVisual</code>.')
  .configure({ ref: 'RadarChartSortConfiguration' })

export type RadarChartSortConfiguration = typeof RadarChartSortConfigurationSchema.infer

export const RadarChartShapeSchema = type("'CIRCLE' | 'POLYGON'").configure({
  ref: 'RadarChartShape',
})

export type RadarChartShape = typeof RadarChartShapeSchema.infer

export const RadarChartAreaStyleSettingsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility settings of a radar chart.'),
  ),
})
  .describe('The configured style settings of a radar chart.')
  .configure({ ref: 'RadarChartAreaStyleSettings' })

export type RadarChartAreaStyleSettings = typeof RadarChartAreaStyleSettingsSchema.infer

export const RadarChartSeriesSettingsSchema = type({
  'AreaStyleSettings?': type(RadarChartAreaStyleSettingsSchema).and(
    type('unknown').describe('The area style settings of a radar chart.'),
  ),
})
  .describe('The series settings of a radar chart.')
  .configure({ ref: 'RadarChartSeriesSettings' })

export type RadarChartSeriesSettings = typeof RadarChartSeriesSettingsSchema.infer

export const RadarChartStartAngleSchema = type('number >= -360 & number <= 360').configure({
  ref: 'RadarChartStartAngle',
})

export type RadarChartStartAngle = typeof RadarChartStartAngleSchema.infer

export const RadarChartConfigurationSchema = type({
  'FieldWells?': type(RadarChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>RadarChartVisual</code>.'),
  ),
  'SortConfiguration?': type(RadarChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>RadarChartVisual</code>.'),
  ),
  'Shape?': type(RadarChartShapeSchema).and(
    type('unknown').describe('The shape of the radar chart.'),
  ),
  'BaseSeriesSettings?': type(RadarChartSeriesSettingsSchema).and(
    type('unknown').describe('The base sreies settings of a radar chart.'),
  ),
  'StartAngle?': type(RadarChartStartAngleSchema).and(
    type('unknown').describe("The start angle of a radar chart's axis."),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'AlternateBandColorsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines the visibility of the colors of alternatign bands in a radar chart.',
    ),
  ),
  'AlternateBandEvenColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the even-numbered alternate bands of a radar chart.'),
  ),
  'AlternateBandOddColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the odd-numbered alternate bands of a radar chart.'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The category axis of a radar chart.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The category label options of a radar chart.'),
  ),
  'ColorAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The color axis of a radar chart.'),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The color label options of a radar chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
})
  .describe('The configuration of a <code>RadarChartVisual</code>.')
  .configure({ ref: 'RadarChartConfiguration' })

export type RadarChartConfiguration = typeof RadarChartConfigurationSchema.infer

export const RadarChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(RadarChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
})
  .describe('A radar chart visual.')
  .configure({ ref: 'RadarChartVisual' })

export type RadarChartVisual = typeof RadarChartVisualSchema.infer

export const VisualSchema = type({
  'TableVisual?': type(TableVisualSchema).and(
    type('unknown').describe(
      '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'PivotTableVisual?': type(PivotTableVisualSchema).and(
    type('unknown').describe(
      '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'BarChartVisual?': type(BarChartVisualSchema).and(
    type('unknown').describe(
      '<p>A bar chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'KPIVisual?': type(KPIVisualSchema).and(
    type('unknown').describe(
      '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'PieChartVisual?': type(PieChartVisualSchema).and(
    type('unknown').describe(
      '<p>A pie or donut chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'GaugeChartVisual?': type(GaugeChartVisualSchema).and(
    type('unknown').describe(
      '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'LineChartVisual?': type(LineChartVisualSchema).and(
    type('unknown').describe(
      '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'HeatMapVisual?': type(HeatMapVisualSchema).and(
    type('unknown').describe(
      '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'TreeMapVisual?': type(TreeMapVisualSchema).and(
    type('unknown').describe(
      '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'GeospatialMapVisual?': type(GeospatialMapVisualSchema).and(
    type('unknown').describe(
      '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilledMapVisual?': type(FilledMapVisualSchema).and(
    type('unknown').describe(
      '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FunnelChartVisual?': type(FunnelChartVisualSchema).and(
    type('unknown').describe(
      '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ScatterPlotVisual?': type(ScatterPlotVisualSchema).and(
    type('unknown').describe(
      '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ComboChartVisual?': type(ComboChartVisualSchema).and(
    type('unknown').describe(
      '<p>A combo chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'BoxPlotVisual?': type(BoxPlotVisualSchema).and(
    type('unknown').describe(
      '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'WaterfallVisual?': type(WaterfallVisualSchema).and(
    type('unknown').describe(
      '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'HistogramVisual?': type(HistogramVisualSchema).and(
    type('unknown').describe(
      '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'WordCloudVisual?': type(WordCloudVisualSchema).and(
    type('unknown').describe(
      '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'InsightVisual?': type(InsightVisualSchema).and(
    type('unknown').describe(
      '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'SankeyDiagramVisual?': type(SankeyDiagramVisualSchema).and(
    type('unknown').describe(
      '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'CustomContentVisual?': type(CustomContentVisualSchema).and(
    type('unknown').describe(
      '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'EmptyVisual?': type(EmptyVisualSchema).and(type('unknown').describe('An empty visual.')),
  'RadarChartVisual?': type(RadarChartVisualSchema).and(
    type('unknown').describe(
      '<p>A radar chart visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/radar-chart.html">Using radar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
})
  .describe(
    '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'Visual' })

export type Visual = typeof VisualSchema.infer

export const VisualListSchema = type(type(VisualSchema).array())
  .and(type('unknown[] <= 30'))
  .configure({ ref: 'VisualList' })

export type VisualList = typeof VisualListSchema.infer

export const SheetTextBoxContentSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 150000 || ctx.mustBe('at most 150000 characters'))
  .configure({ ref: 'SheetTextBoxContent' })

export type SheetTextBoxContent = typeof SheetTextBoxContentSchema.infer

export const SheetTextBoxSchema = type({
  SheetTextBoxId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for a text box. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have text boxes that share identifiers.',
    ),
  ),
  'Content?': type(SheetTextBoxContentSchema).and(
    type('unknown').describe('The content that is displayed in the text box.'),
  ),
})
  .describe('A text box.')
  .configure({ ref: 'SheetTextBox' })

export type SheetTextBox = typeof SheetTextBoxSchema.infer

export const SheetTextBoxListSchema = type(type(SheetTextBoxSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'SheetTextBoxList' })

export type SheetTextBoxList = typeof SheetTextBoxListSchema.infer

export const LayoutElementTypeSchema = type(
  "'VISUAL' | 'FILTER_CONTROL' | 'PARAMETER_CONTROL' | 'TEXT_BOX'",
).configure({ ref: 'LayoutElementType' })

export type LayoutElementType = typeof LayoutElementTypeSchema.infer

export const GridLayoutElementColumnIndexSchema = type(
  'number.integer >= 0 & number.integer <= 35',
).configure({ ref: 'GridLayoutElementColumnIndex' })

export type GridLayoutElementColumnIndex = typeof GridLayoutElementColumnIndexSchema.infer

export const GridLayoutElementColumnSpanSchema = type(
  'number.integer >= 1 & number.integer <= 36',
).configure({ ref: 'GridLayoutElementColumnSpan' })

export type GridLayoutElementColumnSpan = typeof GridLayoutElementColumnSpanSchema.infer

export const GridLayoutElementRowIndexSchema = type(
  'number.integer >= 0 & number.integer <= 9009',
).configure({ ref: 'GridLayoutElementRowIndex' })

export type GridLayoutElementRowIndex = typeof GridLayoutElementRowIndexSchema.infer

export const GridLayoutElementRowSpanSchema = type(
  'number.integer >= 1 & number.integer <= 21',
).configure({ ref: 'GridLayoutElementRowSpan' })

export type GridLayoutElementRowSpan = typeof GridLayoutElementRowSpanSchema.infer

export const GridLayoutElementSchema = type({
  ElementId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('A unique identifier for an element within a grid layout.'),
  ),
  ElementType: type(LayoutElementTypeSchema).and(type('unknown').describe('The type of element.')),
  'ColumnIndex?': type(GridLayoutElementColumnIndexSchema).and(
    type('unknown').describe('The column index for the upper left corner of an element.'),
  ),
  ColumnSpan: type(GridLayoutElementColumnSpanSchema).and(
    type('unknown').describe('The width of a grid element expressed as a number of grid columns.'),
  ),
  'RowIndex?': type(GridLayoutElementRowIndexSchema).and(
    type('unknown').describe('The row index for the upper left corner of an element.'),
  ),
  RowSpan: type(GridLayoutElementRowSpanSchema).and(
    type('unknown').describe('The height of a grid element expressed as a number of grid rows.'),
  ),
})
  .describe('An element within a grid layout.')
  .configure({ ref: 'GridLayoutElement' })

export type GridLayoutElement = typeof GridLayoutElementSchema.infer

export const GridLayoutElementListSchema = type(type(GridLayoutElementSchema).array())
  .and(type('unknown[] <= 430'))
  .configure({ ref: 'GridLayoutElementList' })

export type GridLayoutElementList = typeof GridLayoutElementListSchema.infer

export const ResizeOptionSchema = type("'FIXED' | 'RESPONSIVE'").configure({ ref: 'ResizeOption' })

export type ResizeOption = typeof ResizeOptionSchema.infer

export const GridLayoutScreenCanvasSizeOptionsSchema = type({
  ResizeOption: type(ResizeOptionSchema).and(
    type('unknown').describe(
      '<p>This value determines the layout behavior when the viewport is resized.</p> <ul> <li> <p> <code>FIXED</code>: A fixed width will be used when optimizing the layout. In the Amazon QuickSight console, this option is called <code>Classic</code>.</p> </li> <li> <p> <code>RESPONSIVE</code>: The width of the canvas will be responsive and optimized to the view port. In the Amazon QuickSight console, this option is called <code>Tiled</code>.</p> </li> </ul>',
    ),
  ),
  'OptimizedViewPortWidth?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width that the view port will be optimized for when the layout renders.',
    ),
  ),
})
  .describe('The options that determine the sizing of the canvas used in a grid layout.')
  .configure({ ref: 'GridLayoutScreenCanvasSizeOptions' })

export type GridLayoutScreenCanvasSizeOptions = typeof GridLayoutScreenCanvasSizeOptionsSchema.infer

export const GridLayoutCanvasSizeOptionsSchema = type({
  'ScreenCanvasSizeOptions?': type(GridLayoutScreenCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the sizing of the canvas used in a grid layout.',
    ),
  ),
})
  .describe('Configuration options for the canvas of a grid layout.')
  .configure({ ref: 'GridLayoutCanvasSizeOptions' })

export type GridLayoutCanvasSizeOptions = typeof GridLayoutCanvasSizeOptionsSchema.infer

export const GridLayoutConfigurationSchema = type({
  Elements: type(GridLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in a grid layout.'),
  ),
  'CanvasSizeOptions?': GridLayoutCanvasSizeOptionsSchema,
})
  .describe(
    '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
  )
  .configure({ ref: 'GridLayoutConfiguration' })

export type GridLayoutConfiguration = typeof GridLayoutConfigurationSchema.infer

export const UnlimitedPixelLengthSchema = type('string')
  .describe(
    'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
  )
  .configure({ ref: 'UnlimitedPixelLength' })

export type UnlimitedPixelLength = typeof UnlimitedPixelLengthSchema.infer

export const SheetElementConfigurationOverridesSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>Determines whether or not the overrides are visible. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code> </p> </li> <li> <p> <code>HIDDEN</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('The override configuration of the rendering rules of a sheet.')
  .configure({ ref: 'SheetElementConfigurationOverrides' })

export type SheetElementConfigurationOverrides =
  typeof SheetElementConfigurationOverridesSchema.infer

export const SheetElementRenderingRuleSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the rendering rules of a sheet.'),
  ),
  ConfigurationOverrides: type(SheetElementConfigurationOverridesSchema).and(
    type('unknown').describe('The override configuration of the rendering rules of a sheet.'),
  ),
})
  .describe('The rendering rules of a sheet that uses a free-form layout.')
  .configure({ ref: 'SheetElementRenderingRule' })

export type SheetElementRenderingRule = typeof SheetElementRenderingRuleSchema.infer

export const SheetElementRenderingRuleListSchema = type(
  type(SheetElementRenderingRuleSchema).array(),
)
  .and(type('unknown[] <= 10000'))
  .configure({ ref: 'SheetElementRenderingRuleList' })

export type SheetElementRenderingRuleList = typeof SheetElementRenderingRuleListSchema.infer

export const FreeFormLayoutElementBorderStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The border visibility of a free-form layout element.'),
  ),
  'Color?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('The border color of a free-form layout element.'),
  ),
})
  .describe('The background style configuration of a free-form layout element.')
  .configure({ ref: 'FreeFormLayoutElementBorderStyle' })

export type FreeFormLayoutElementBorderStyle = typeof FreeFormLayoutElementBorderStyleSchema.infer

export const FreeFormLayoutElementBackgroundStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The background visibility of a free-form layout element.'),
  ),
  'Color?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('The background color of a free-form layout element.'),
  ),
})
  .describe('The background style configuration of a free-form layout element.')
  .configure({ ref: 'FreeFormLayoutElementBackgroundStyle' })

export type FreeFormLayoutElementBackgroundStyle =
  typeof FreeFormLayoutElementBackgroundStyleSchema.infer

export const LoadingAnimationSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration of <code>LoadingAnimation</code>.'),
  ),
})
  .describe('The configuration of loading animation in free-form layout. ')
  .configure({ ref: 'LoadingAnimation' })

export type LoadingAnimation = typeof LoadingAnimationSchema.infer

export const FreeFormLayoutElementSchema = type({
  ElementId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('A unique identifier for an element within a free-form layout.'),
  ),
  ElementType: type(LayoutElementTypeSchema).and(type('unknown').describe('The type of element.')),
  XAxisLocation: type(PixelLengthSchema).and(
    type('unknown').describe('The x-axis coordinate of the element.'),
  ),
  YAxisLocation: type(UnlimitedPixelLengthSchema).and(
    type('unknown').describe('The y-axis coordinate of the element.'),
  ),
  Width: type(PixelLengthSchema).and(
    type('unknown').describe('The width of an element within a free-form layout.'),
  ),
  Height: type(PixelLengthSchema).and(
    type('unknown').describe('The height of an element within a free-form layout.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of an element within a free-form layout.'),
  ),
  'RenderingRules?': type(SheetElementRenderingRuleListSchema).and(
    type('unknown').describe(
      'The rendering rules that determine when an element should be displayed within a free-form layout.',
    ),
  ),
  'BorderStyle?': type(FreeFormLayoutElementBorderStyleSchema).and(
    type('unknown').describe('The border style configuration of a free-form layout element.'),
  ),
  'SelectedBorderStyle?': type(FreeFormLayoutElementBorderStyleSchema).and(
    type('unknown').describe(
      'The border style configuration of a free-form layout element. This border style is used when the element is selected.',
    ),
  ),
  'BackgroundStyle?': type(FreeFormLayoutElementBackgroundStyleSchema).and(
    type('unknown').describe('The background style configuration of a free-form layout element.'),
  ),
  'LoadingAnimation?': type(LoadingAnimationSchema).and(
    type('unknown').describe('The loading animation configuration of a free-form layout element.'),
  ),
})
  .describe('An element within a free-form layout.')
  .configure({ ref: 'FreeFormLayoutElement' })

export type FreeFormLayoutElement = typeof FreeFormLayoutElementSchema.infer

export const FreeFromLayoutElementListSchema = type(type(FreeFormLayoutElementSchema).array())
  .and(type('unknown[] <= 430'))
  .configure({ ref: 'FreeFromLayoutElementList' })

export type FreeFromLayoutElementList = typeof FreeFromLayoutElementListSchema.infer

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = type({
  OptimizedViewPortWidth: type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width that the view port will be optimized for when the layout renders.',
    ),
  ),
})
  .describe('The options that determine the sizing of the canvas used in a free-form layout.')
  .configure({ ref: 'FreeFormLayoutScreenCanvasSizeOptions' })

export type FreeFormLayoutScreenCanvasSizeOptions =
  typeof FreeFormLayoutScreenCanvasSizeOptionsSchema.infer

export const FreeFormLayoutCanvasSizeOptionsSchema = type({
  'ScreenCanvasSizeOptions?': type(FreeFormLayoutScreenCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the sizing of the canvas used in a free-form layout.',
    ),
  ),
})
  .describe('Configuration options for the canvas of a free-form layout.')
  .configure({ ref: 'FreeFormLayoutCanvasSizeOptions' })

export type FreeFormLayoutCanvasSizeOptions = typeof FreeFormLayoutCanvasSizeOptionsSchema.infer

export const FreeFormLayoutConfigurationSchema = type({
  Elements: type(FreeFromLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in a free-form layout.'),
  ),
  'CanvasSizeOptions?': FreeFormLayoutCanvasSizeOptionsSchema,
})
  .describe('The configuration of a free-form layout.')
  .configure({ ref: 'FreeFormLayoutConfiguration' })

export type FreeFormLayoutConfiguration = typeof FreeFormLayoutConfigurationSchema.infer

export const FreeFormSectionLayoutConfigurationSchema = type({
  Elements: type(FreeFromLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in the free-form layout.'),
  ),
})
  .describe('The free-form layout configuration of a section.')
  .configure({ ref: 'FreeFormSectionLayoutConfiguration' })

export type FreeFormSectionLayoutConfiguration =
  typeof FreeFormSectionLayoutConfigurationSchema.infer

export const SectionLayoutConfigurationSchema = type({
  FreeFormLayout: type(FreeFormSectionLayoutConfigurationSchema).and(
    type('unknown').describe('The free-form layout configuration of a section.'),
  ),
})
  .describe('The layout configuration of a section.')
  .configure({ ref: 'SectionLayoutConfiguration' })

export type SectionLayoutConfiguration = typeof SectionLayoutConfigurationSchema.infer

export const LengthSchema = type('string')
  .describe('String based length that is composed of value and unit')
  .configure({ ref: 'Length' })

export type Length = typeof LengthSchema.infer

export const SpacingSchema = type({
  'Top?': type(LengthSchema).and(type('unknown').describe('Define the top spacing.')),
  'Bottom?': type(LengthSchema).and(type('unknown').describe('Define the bottom spacing.')),
  'Left?': type(LengthSchema).and(type('unknown').describe('Define the left spacing.')),
  'Right?': type(LengthSchema).and(type('unknown').describe('Define the right spacing.')),
})
  .describe('The configuration of spacing (often a margin or padding).')
  .configure({ ref: 'Spacing' })

export type Spacing = typeof SpacingSchema.infer

export const SectionStyleSchema = type({
  'Height?': type(PixelLengthSchema).and(
    type('unknown').describe(
      '<p>The height of a section.</p> <p>Heights can only be defined for header and footer sections. The default height margin is 0.5 inches. </p>',
    ),
  ),
  'Padding?': type(SpacingSchema).and(
    type('unknown').describe(
      '<p>The spacing between section content and its top, bottom, left, and right edges.</p> <p>There is no padding by default.</p>',
    ),
  ),
})
  .describe('The options that style a section.')
  .configure({ ref: 'SectionStyle' })

export type SectionStyle = typeof SectionStyleSchema.infer

export const HeaderFooterSectionConfigurationSchema = type({
  SectionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the header or footer section.'),
  ),
  Layout: type(SectionLayoutConfigurationSchema).and(
    type('unknown').describe('The layout configuration of the header or footer section.'),
  ),
  'Style?': type(SectionStyleSchema).and(
    type('unknown').describe('The style options of a header or footer section.'),
  ),
})
  .describe('The configuration of a header or footer section.')
  .configure({ ref: 'HeaderFooterSectionConfiguration' })

export type HeaderFooterSectionConfiguration = typeof HeaderFooterSectionConfigurationSchema.infer

export const HeaderFooterSectionConfigurationListSchema = type(
  type(HeaderFooterSectionConfigurationSchema).array(),
)
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'HeaderFooterSectionConfigurationList' })

export type HeaderFooterSectionConfigurationList =
  typeof HeaderFooterSectionConfigurationListSchema.infer

export const BodySectionContentSchema = type({
  'Layout?': type(SectionLayoutConfigurationSchema).and(
    type('unknown').describe('The layout configuration of a body section.'),
  ),
})
  .describe('The configuration of content in a body section.')
  .configure({ ref: 'BodySectionContent' })

export type BodySectionContent = typeof BodySectionContentSchema.infer

export const SectionPageBreakStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'SectionPageBreakStatus',
})

export type SectionPageBreakStatus = typeof SectionPageBreakStatusSchema.infer

export const SectionAfterPageBreakSchema = type({
  'Status?': type(SectionPageBreakStatusSchema).and(
    type('unknown').describe(
      'The option that enables or disables a page break at the end of a section.',
    ),
  ),
})
  .describe('The configuration of a page break after a section.')
  .configure({ ref: 'SectionAfterPageBreak' })

export type SectionAfterPageBreak = typeof SectionAfterPageBreakSchema.infer

export const SectionPageBreakConfigurationSchema = type({
  'After?': type(SectionAfterPageBreakSchema).and(
    type('unknown').describe('The configuration of a page break after a section.'),
  ),
})
  .describe('The configuration of a page break for a section.')
  .configure({ ref: 'SectionPageBreakConfiguration' })

export type SectionPageBreakConfiguration = typeof SectionPageBreakConfigurationSchema.infer

export const BodySectionConfigurationSchema = type({
  SectionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of a body section.'),
  ),
  Content: type(BodySectionContentSchema).and(
    type('unknown').describe('The configuration of content in a body section.'),
  ),
  'Style?': type(SectionStyleSchema).and(
    type('unknown').describe('The style options of a body section.'),
  ),
  'PageBreakConfiguration?': type(SectionPageBreakConfigurationSchema).and(
    type('unknown').describe('The configuration of a page break for a section.'),
  ),
})
  .describe('The configuration of a body section.')
  .configure({ ref: 'BodySectionConfiguration' })

export type BodySectionConfiguration = typeof BodySectionConfigurationSchema.infer

export const BodySectionConfigurationListSchema = type(type(BodySectionConfigurationSchema).array())
  .and(type('unknown[] <= 28'))
  .configure({ ref: 'BodySectionConfigurationList' })

export type BodySectionConfigurationList = typeof BodySectionConfigurationListSchema.infer

export const PaperSizeSchema = type(
  "'US_LETTER' | 'US_LEGAL' | 'US_TABLOID_LEDGER' | 'A0' | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'JIS_B4' | 'JIS_B5'",
).configure({ ref: 'PaperSize' })

export type PaperSize = typeof PaperSizeSchema.infer

export const PaperOrientationSchema = type("'PORTRAIT' | 'LANDSCAPE'").configure({
  ref: 'PaperOrientation',
})

export type PaperOrientation = typeof PaperOrientationSchema.infer

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = type({
  'PaperSize?': type(PaperSizeSchema).and(
    type('unknown').describe('The paper size that is used to define canvas dimensions.'),
  ),
  'PaperOrientation?': type(PaperOrientationSchema).and(
    type('unknown').describe(
      '<p>The paper orientation that is used to define canvas dimensions. Choose one of the following options:</p> <ul> <li> <p>PORTRAIT</p> </li> <li> <p>LANDSCAPE</p> </li> </ul>',
    ),
  ),
  'PaperMargin?': type(SpacingSchema).and(
    type('unknown').describe(
      'Defines the spacing between the canvas content and the top, bottom, left, and right edges.',
    ),
  ),
})
  .describe('The options for a paper canvas of a section-based layout.')
  .configure({ ref: 'SectionBasedLayoutPaperCanvasSizeOptions' })

export type SectionBasedLayoutPaperCanvasSizeOptions =
  typeof SectionBasedLayoutPaperCanvasSizeOptionsSchema.infer

export const SectionBasedLayoutCanvasSizeOptionsSchema = type({
  'PaperCanvasSizeOptions?': type(SectionBasedLayoutPaperCanvasSizeOptionsSchema).and(
    type('unknown').describe('The options for a paper canvas of a section-based layout.'),
  ),
})
  .describe('The options for the canvas of a section-based layout.')
  .configure({ ref: 'SectionBasedLayoutCanvasSizeOptions' })

export type SectionBasedLayoutCanvasSizeOptions =
  typeof SectionBasedLayoutCanvasSizeOptionsSchema.infer

export const SectionBasedLayoutConfigurationSchema = type({
  HeaderSections: type(HeaderFooterSectionConfigurationListSchema).and(
    type('unknown').describe('A list of header section configurations.'),
  ),
  BodySections: type(BodySectionConfigurationListSchema).and(
    type('unknown').describe('A list of body section configurations.'),
  ),
  FooterSections: type(HeaderFooterSectionConfigurationListSchema).and(
    type('unknown').describe('A list of footer section configurations.'),
  ),
  CanvasSizeOptions: type(SectionBasedLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('The options for the canvas of a section-based layout.'),
  ),
})
  .describe('The configuration for a section-based layout.')
  .configure({ ref: 'SectionBasedLayoutConfiguration' })

export type SectionBasedLayoutConfiguration = typeof SectionBasedLayoutConfigurationSchema.infer

export const LayoutConfigurationSchema = type({
  'GridLayout?': type(GridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A type of layout that can be used on a sheet. In a grid layout, visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size. A grid layout can be configured to behave in one of two ways when the viewport is resized: <code>FIXED</code> or <code>RESPONSIVE</code>.',
    ),
  ),
  'FreeFormLayout?': type(FreeFormLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A free-form is optimized for a fixed width and has more control over the exact placement of layout elements.',
    ),
  ),
  'SectionBasedLayout?': type(SectionBasedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A section based layout organizes visuals into multiple sections and has customized header, footer and page break.',
    ),
  ),
})
  .describe(
    '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'LayoutConfiguration' })

export type LayoutConfiguration = typeof LayoutConfigurationSchema.infer

export const LayoutSchema = type({
  Configuration: type(LayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines what the type of layout for a sheet.',
    ),
  ),
})
  .describe(
    '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'Layout' })

export type Layout = typeof LayoutSchema.infer

export const LayoutListSchema = type(type(LayoutSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'LayoutList' })

export type LayoutList = typeof LayoutListSchema.infer

export const SheetControlLayoutConfigurationSchema = type({
  'GridLayout?': type(GridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines the elements and canvas size options of sheet control.',
    ),
  ),
})
  .describe(
    'The configuration that determines the elements and canvas size options of sheet control.',
  )
  .configure({ ref: 'SheetControlLayoutConfiguration' })

export type SheetControlLayoutConfiguration = typeof SheetControlLayoutConfigurationSchema.infer

export const SheetControlLayoutSchema = type({
  Configuration: type(SheetControlLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines the elements and canvas size options of sheet control.',
    ),
  ),
})
  .describe('A grid layout to define the placement of sheet control.')
  .configure({ ref: 'SheetControlLayout' })

export type SheetControlLayout = typeof SheetControlLayoutSchema.infer

export const SheetControlLayoutListSchema = type(type(SheetControlLayoutSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'SheetControlLayoutList' })

export type SheetControlLayoutList = typeof SheetControlLayoutListSchema.infer

export const SheetContentTypeSchema = type("'PAGINATED' | 'INTERACTIVE'").configure({
  ref: 'SheetContentType',
})

export type SheetContentType = typeof SheetContentTypeSchema.infer

export const SheetDefinitionSchema = type({
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of a sheet.'),
  ),
  'Title?': type(SheetTitleSchema).and(type('unknown').describe('The title of the sheet.')),
  'Description?': type(SheetDescriptionSchema).and(
    type('unknown').describe('A description of the sheet.'),
  ),
  'Name?': type(SheetNameSchema).and(
    type('unknown').describe(
      "The name of the sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
    ),
  ),
  'ParameterControls?': type(ParameterControlListSchema).and(
    type('unknown').describe(
      '<p>The list of parameter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-controls.html">Using a Control with a Parameter in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterControls?': type(FilterControlListSchema).and(
    type('unknown').describe(
      '<p>The list of filter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filter-controls.html">Adding filter controls to analysis sheets</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'Visuals?': type(VisualListSchema).and(
    type('unknown').describe(
      'A list of the visuals that are on a sheet. Visual placement is determined by the layout of the sheet.',
    ),
  ),
  'TextBoxes?': type(SheetTextBoxListSchema).and(
    type('unknown').describe('The text boxes that are on a sheet.'),
  ),
  'Layouts?': type(LayoutListSchema).and(
    type('unknown').describe(
      '<p>Layouts define how the components of a sheet are arranged.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'SheetControlLayouts?': type(SheetControlLayoutListSchema).and(
    type('unknown').describe('The control layouts of the sheet.'),
  ),
  'ContentType?': type(SheetContentTypeSchema).and(
    type('unknown').describe(
      '<p>The layout content type of the sheet. Choose one of the following options:</p> <ul> <li> <p> <code>PAGINATED</code>: Creates a sheet for a paginated report.</p> </li> <li> <p> <code>INTERACTIVE</code>: Creates a sheet for an interactive dashboard.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
  )
  .configure({ ref: 'SheetDefinition' })

export type SheetDefinition = typeof SheetDefinitionSchema.infer

export const SheetDefinitionListSchema = type(type(SheetDefinitionSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'SheetDefinitionList' })

export type SheetDefinitionList = typeof SheetDefinitionListSchema.infer

export const CalculatedFieldSchema = type({
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that is used in this calculated field.'),
  ),
  Name: type(ColumnNameSchema).and(type('unknown').describe('The name of the calculated field.')),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the calculated field.'),
  ),
})
  .describe('The calculated field of an analysis.')
  .configure({ ref: 'CalculatedField' })

export type CalculatedField = typeof CalculatedFieldSchema.infer

export const CalculatedFieldsSchema = type(type(CalculatedFieldSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'CalculatedFields' })

export type CalculatedFields = typeof CalculatedFieldsSchema.infer

export const ParameterValueTypeSchema = type("'MULTI_VALUED' | 'SINGLE_VALUED'").configure({
  ref: 'ParameterValueType',
})

export type ParameterValueType = typeof ParameterValueTypeSchema.infer

export const DynamicDefaultValueSchema = type({
  'UserNameColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the username.'),
  ),
  'GroupNameColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the group name.'),
  ),
  DefaultValueColumn: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the default value of each user or group.'),
  ),
})
  .describe('Defines different defaults to the users or groups based on mapping.')
  .configure({ ref: 'DynamicDefaultValue' })

export type DynamicDefaultValue = typeof DynamicDefaultValueSchema.infer

export const StringDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>StringDefaultValues</code>. Different defaults displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(StringDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DecimalDefaultValues</code>.'),
  ),
})
  .describe('The default values of the <code>StringParameterDeclaration</code>.')
  .configure({ ref: 'StringDefaultValues' })

export type StringDefaultValues = typeof StringDefaultValuesSchema.infer

export const ValueWhenUnsetOptionSchema = type("'RECOMMENDED_VALUE' | 'NULL'").configure({
  ref: 'ValueWhenUnsetOption',
})

export type ValueWhenUnsetOption = typeof ValueWhenUnsetOptionSchema.infer

export const StringValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveStringSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
})
  .describe(
    'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
  )
  .configure({ ref: 'StringValueWhenUnsetConfiguration' })

export type StringValueWhenUnsetConfiguration = typeof StringValueWhenUnsetConfigurationSchema.infer

export const StringParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(StringDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(StringValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
    ),
  ),
})
  .describe('A parameter declaration for the <code>String</code> data type.')
  .configure({ ref: 'StringParameterDeclaration' })

export type StringParameterDeclaration = typeof StringParameterDeclarationSchema.infer

export const DecimalDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>DecimalDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(DecimalDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DecimalDefaultValues</code>.'),
  ),
})
  .describe('The default values of the <code>DecimalParameterDeclaration</code>.')
  .configure({ ref: 'DecimalDefaultValues' })

export type DecimalDefaultValues = typeof DecimalDefaultValuesSchema.infer

export const DecimalValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveDoubleSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
})
  .describe(
    'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
  )
  .configure({ ref: 'DecimalValueWhenUnsetConfiguration' })

export type DecimalValueWhenUnsetConfiguration =
  typeof DecimalValueWhenUnsetConfigurationSchema.infer

export const DecimalParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(DecimalDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(DecimalValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
    ),
  ),
})
  .describe('A parameter declaration for the <code>Decimal</code> data type.')
  .configure({ ref: 'DecimalParameterDeclaration' })

export type DecimalParameterDeclaration = typeof DecimalParameterDeclarationSchema.infer

export const IntegerDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>IntegerDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(IntegerDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>IntegerDefaultValues</code>.'),
  ),
})
  .describe('The default values of the <code>IntegerParameterDeclaration</code>.')
  .configure({ ref: 'IntegerDefaultValues' })

export type IntegerDefaultValues = typeof IntegerDefaultValuesSchema.infer

export const IntegerValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveLongSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
})
  .describe(
    '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'IntegerValueWhenUnsetConfiguration' })

export type IntegerValueWhenUnsetConfiguration =
  typeof IntegerValueWhenUnsetConfigurationSchema.infer

export const IntegerParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(IntegerDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(IntegerValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Integer</code> data type.'),
  ),
})
  .describe('A parameter declaration for the <code>Integer</code> data type.')
  .configure({ ref: 'IntegerParameterDeclaration' })

export type IntegerParameterDeclaration = typeof IntegerParameterDeclarationSchema.infer

export const RollingDateConfigurationSchema = type({
  'DataSetIdentifier?': type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that is used in the rolling date configuration.'),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the rolling date configuration.'),
  ),
})
  .describe('The rolling date configuration of a date time filter.')
  .configure({ ref: 'RollingDateConfiguration' })

export type RollingDateConfiguration = typeof RollingDateConfigurationSchema.infer

export const DateTimeDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>DataTimeDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(DateTimeDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DataTimeDefaultValues</code>.'),
  ),
  'RollingDate?': type(RollingDateConfigurationSchema).and(
    type('unknown').describe(
      'The rolling date of the <code>DataTimeDefaultValues</code>. The date is determined from the dataset based on input expression.',
    ),
  ),
})
  .describe('The default values of the <code>DateTimeParameterDeclaration</code>.')
  .configure({ ref: 'DateTimeDefaultValues' })

export type DateTimeDefaultValues = typeof DateTimeDefaultValuesSchema.infer

export const DateTimeValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveTimestampSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
})
  .describe(
    'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
  )
  .configure({ ref: 'DateTimeValueWhenUnsetConfiguration' })

export type DateTimeValueWhenUnsetConfiguration =
  typeof DateTimeValueWhenUnsetConfigurationSchema.infer

export const DateTimeParameterDeclarationSchema = type({
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(DateTimeDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  'ValueWhenUnset?': type(DateTimeValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
    ),
  ),
})
  .describe('A parameter declaration for the <code>DateTime</code> data type.')
  .configure({ ref: 'DateTimeParameterDeclaration' })

export type DateTimeParameterDeclaration = typeof DateTimeParameterDeclarationSchema.infer

export const ParameterDeclarationSchema = type({
  'StringParameterDeclaration?': type(StringParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>String</code> data type.'),
  ),
  'DecimalParameterDeclaration?': type(DecimalParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Decimal</code> data type.'),
  ),
  'IntegerParameterDeclaration?': type(IntegerParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Integer</code> data type.'),
  ),
  'DateTimeParameterDeclaration?': type(DateTimeParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>DateTime</code> data type.'),
  ),
})
  .describe(
    '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'ParameterDeclaration' })

export type ParameterDeclaration = typeof ParameterDeclarationSchema.infer

export const ParameterDeclarationListSchema = type(type(ParameterDeclarationSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'ParameterDeclarationList' })

export type ParameterDeclarationList = typeof ParameterDeclarationListSchema.infer

export const CategoryFilterMatchOperatorSchema = type(
  "'EQUALS' | 'DOES_NOT_EQUAL' | 'CONTAINS' | 'DOES_NOT_CONTAIN' | 'STARTS_WITH' | 'ENDS_WITH'",
).configure({ ref: 'CategoryFilterMatchOperator' })

export type CategoryFilterMatchOperator = typeof CategoryFilterMatchOperatorSchema.infer

export const CategoryFilterSelectAllOptionsSchema = type("'FILTER_ALL_VALUES'").configure({
  ref: 'CategoryFilterSelectAllOptions',
})

export type CategoryFilterSelectAllOptions = typeof CategoryFilterSelectAllOptionsSchema.infer

export const FilterListConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValues?': type(CategoryValueListSchema).and(
    type('unknown').describe('The list of category values for the filter.'),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('A list of filter configurations.')
  .configure({ ref: 'FilterListConfiguration' })

export type FilterListConfiguration = typeof FilterListConfigurationSchema.infer

export const FilterNullOptionSchema = type(
  "'ALL_VALUES' | 'NULLS_ONLY' | 'NON_NULLS_ONLY'",
).configure({ ref: 'FilterNullOption' })

export type FilterNullOption = typeof FilterNullOptionSchema.infer

export const CustomFilterListConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValues?': type(CategoryValueListSchema).and(
    type('unknown').describe('The list of category values for the filter.'),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
})
  .describe('A list of custom filter values.')
  .configure({ ref: 'CustomFilterListConfiguration' })

export type CustomFilterListConfiguration = typeof CustomFilterListConfigurationSchema.infer

export const CustomFilterConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValue?': type(CategoryValueSchema).and(
    type('unknown').describe(
      '<p>The category value for the filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
    ),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>CategoryValue</code>.</p>',
    ),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'A custom filter that filters based on a single value. This filter can be partially matched.',
  )
  .configure({ ref: 'CustomFilterConfiguration' })

export type CustomFilterConfiguration = typeof CustomFilterConfigurationSchema.infer

export const CategoryFilterConfigurationSchema = type({
  'FilterListConfiguration?': type(FilterListConfigurationSchema).and(
    type('unknown').describe(
      'A list of filter configurations. In the Amazon QuickSight console, this filter type is called a filter list.',
    ),
  ),
  'CustomFilterListConfiguration?': type(CustomFilterListConfigurationSchema).and(
    type('unknown').describe(
      'A list of custom filter values. In the Amazon QuickSight console, this filter type is called a custom filter list.',
    ),
  ),
  'CustomFilterConfiguration?': type(CustomFilterConfigurationSchema).and(
    type('unknown').describe(
      'A custom filter that filters based on a single value. This filter can be partially matched.',
    ),
  ),
})
  .describe(
    '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'CategoryFilterConfiguration' })

export type CategoryFilterConfiguration = typeof CategoryFilterConfigurationSchema.infer

export const CategoryFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  Configuration: type(CategoryFilterConfigurationSchema).and(
    type('unknown').describe('The configuration for a <code>CategoryFilter</code>.'),
  ),
})
  .describe(
    '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'CategoryFilter' })

export type CategoryFilter = typeof CategoryFilterSchema.infer

export const NumericRangeFilterValueSchema = type({
  'StaticValue?': type(DoubleSchema).and(
    type('unknown').describe('The static value of the numeric range filter.'),
  ),
  'Parameter?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter that is used in the numeric range.'),
  ),
})
  .describe('The value input pf the numeric range filter.')
  .configure({ ref: 'NumericRangeFilterValue' })

export type NumericRangeFilterValue = typeof NumericRangeFilterValueSchema.infer

export const NumericFilterSelectAllOptionsSchema = type("'FILTER_ALL_VALUES'").configure({
  ref: 'NumericFilterSelectAllOptions',
})

export type NumericFilterSelectAllOptions = typeof NumericFilterSelectAllOptionsSchema.infer

export const NumericRangeFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'IncludeMinimum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the minimum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'IncludeMaximum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the maximum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'RangeMinimum?': type(NumericRangeFilterValueSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  'RangeMaximum?': type(NumericRangeFilterValueSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  'SelectAllOptions?': type(NumericFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the filter.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
})
  .describe('A <code>NumericRangeFilter</code> filters values that are within the value range.')
  .configure({ ref: 'NumericRangeFilter' })

export type NumericRangeFilter = typeof NumericRangeFilterSchema.infer

export const NumericEqualityMatchOperatorSchema = type("'EQUALS' | 'DOES_NOT_EQUAL'").configure({
  ref: 'NumericEqualityMatchOperator',
})

export type NumericEqualityMatchOperator = typeof NumericEqualityMatchOperatorSchema.infer

export const NumericEqualityFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Value?': type(DoubleSchema).and(type('unknown').describe('The input value.')),
  'SelectAllOptions?': type(NumericFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  MatchOperator: type(NumericEqualityMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the filter.'),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
  )
  .configure({ ref: 'NumericEqualityFilter' })

export type NumericEqualityFilter = typeof NumericEqualityFilterSchema.infer

export const TimeEqualityFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Value?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The value of a <code>TimeEquality</code> filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>Value</code>.</p>',
    ),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
})
  .describe('A <code>TimeEqualityFilter</code> filters values that are equal to a given value.')
  .configure({ ref: 'TimeEqualityFilter' })

export type TimeEqualityFilter = typeof TimeEqualityFilterSchema.infer

export const TimeRangeFilterValueSchema = type({
  'StaticValue?': type(TimestampSchema).and(type('unknown').describe('The static input value.')),
  'RollingDate?': type(RollingDateConfigurationSchema).and(
    type('unknown').describe('The rolling date input value.'),
  ),
  'Parameter?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter type input value.'),
  ),
})
  .describe(
    '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'TimeRangeFilterValue' })

export type TimeRangeFilterValue = typeof TimeRangeFilterValueSchema.infer

export const ExcludePeriodConfigurationSchema = type({
  Amount: type(IntegerSchema).and(
    type('unknown').describe('The amount or number of the exclude period.'),
  ),
  Granularity: type(TimeGranularitySchema).and(
    type('unknown').describe('The granularity or unit (day, month, year) of the exclude period.'),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the exclude period. Choose from the following options:</p> <ul> <li> <p> <code>ENABLED</code> </p> </li> <li> <p> <code>DISABLED</code> </p> </li> </ul>',
    ),
  ),
})
  .describe(
    'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
  )
  .configure({ ref: 'ExcludePeriodConfiguration' })

export type ExcludePeriodConfiguration = typeof ExcludePeriodConfigurationSchema.infer

export const TimeRangeFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'IncludeMinimum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the minimum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'IncludeMaximum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the maximum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'RangeMinimumValue?': type(TimeRangeFilterValueSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  'RangeMaximumValue?': type(TimeRangeFilterValueSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
  'ExcludePeriodConfiguration?': type(ExcludePeriodConfigurationSchema).and(
    type('unknown').describe('The exclude period of the time range filter.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
})
  .describe('A <code>TimeRangeFilter</code> filters values that are between two specified values.')
  .configure({ ref: 'TimeRangeFilter' })

export type TimeRangeFilter = typeof TimeRangeFilterSchema.infer

export const AnchorOptionSchema = type("'NOW'").configure({ ref: 'AnchorOption' })

export type AnchorOption = typeof AnchorOptionSchema.infer

export const AnchorDateConfigurationSchema = type({
  'AnchorOption?': type(AnchorOptionSchema).and(
    type('unknown').describe(
      '<p>The options for the date configuration. Choose one of the options below:</p> <ul> <li> <p> <code>NOW</code> </p> </li> </ul>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      'The name of the parameter that is used for the anchor date configuration.',
    ),
  ),
})
  .describe('The date configuration of the filter.')
  .configure({ ref: 'AnchorDateConfiguration' })

export type AnchorDateConfiguration = typeof AnchorDateConfigurationSchema.infer

export const RelativeDateTypeSchema = type(
  "'PREVIOUS' | 'THIS' | 'LAST' | 'NOW' | 'NEXT'",
).configure({ ref: 'RelativeDateType' })

export type RelativeDateType = typeof RelativeDateTypeSchema.infer

export const RelativeDatesFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  AnchorDateConfiguration: type(AnchorDateConfigurationSchema).and(
    type('unknown').describe('The date configuration of the filter.'),
  ),
  'MinimumGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The minimum granularity (period granularity) of the relative dates filter.',
    ),
  ),
  TimeGranularity: type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  RelativeDateType: type(RelativeDateTypeSchema).and(
    type('unknown').describe(
      '<p>The range date type of the filter. Choose one of the options below:</p> <ul> <li> <p> <code>PREVIOUS</code> </p> </li> <li> <p> <code>THIS</code> </p> </li> <li> <p> <code>LAST</code> </p> </li> <li> <p> <code>NOW</code> </p> </li> <li> <p> <code>NEXT</code> </p> </li> </ul>',
    ),
  ),
  'RelativeDateValue?': type(IntegerSchema).and(
    type('unknown').describe('The date value of the filter.'),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
  'ExcludePeriodConfiguration?': type(ExcludePeriodConfigurationSchema).and(
    type('unknown').describe('The configuration for the exclude period of the filter.'),
  ),
})
  .describe('A <code>RelativeDatesFilter</code> filters relative dates values.')
  .configure({ ref: 'RelativeDatesFilter' })

export type RelativeDatesFilter = typeof RelativeDatesFilterSchema.infer

export const AggregationSortConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that determines the sort order of aggregated values.'),
  ),
  SortDirection: type(SortDirectionSchema).and(
    type('unknown').describe(
      '<p>The sort direction of values.</p> <ul> <li> <p> <code>ASC</code>: Sort in ascending order.</p> </li> <li> <p> <code>DESC</code>: Sort in descending order.</p> </li> </ul>',
    ),
  ),
  AggregationFunction: type(AggregationFunctionSchema).and(
    type('unknown').describe('The function that aggregates the values in <code>Column</code>.'),
  ),
})
  .describe('The configuration options to sort aggregated values.')
  .configure({ ref: 'AggregationSortConfiguration' })

export type AggregationSortConfiguration = typeof AggregationSortConfigurationSchema.infer

export const AggregationSortConfigurationListSchema = type(
  type(AggregationSortConfigurationSchema).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'AggregationSortConfigurationList' })

export type AggregationSortConfigurationList = typeof AggregationSortConfigurationListSchema.infer

export const TopBottomFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Limit?': type(IntegerSchema).and(
    type('unknown').describe('The number of items to include in the top bottom filter results.'),
  ),
  AggregationSortConfigurations: type(AggregationSortConfigurationListSchema).and(
    type('unknown').describe('The aggregation and sort configuration of the top bottom filter.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
})
  .describe('A <code>TopBottomFilter</code> filters values that are at the top or the bottom.')
  .configure({ ref: 'TopBottomFilter' })

export type TopBottomFilter = typeof TopBottomFilterSchema.infer

export const FilterSchema = type({
  'CategoryFilter?': type(CategoryFilterSchema).and(
    type('unknown').describe(
      '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'NumericRangeFilter?': type(NumericRangeFilterSchema).and(
    type('unknown').describe(
      'A <code>NumericRangeFilter</code> filters numeric values that are either inside or outside a given numeric range.',
    ),
  ),
  'NumericEqualityFilter?': type(NumericEqualityFilterSchema).and(
    type('unknown').describe(
      'A <code>NumericEqualityFilter</code> filters numeric values that equal or do not equal a given numeric value.',
    ),
  ),
  'TimeEqualityFilter?': type(TimeEqualityFilterSchema).and(
    type('unknown').describe(
      'A <code>TimeEqualityFilter</code> filters date-time values that equal or do not equal a given date/time value.',
    ),
  ),
  'TimeRangeFilter?': type(TimeRangeFilterSchema).and(
    type('unknown').describe(
      'A <code>TimeRangeFilter</code> filters date-time values that are either inside or outside a given date/time range.',
    ),
  ),
  'RelativeDatesFilter?': type(RelativeDatesFilterSchema).and(
    type('unknown').describe(
      'A <code>RelativeDatesFilter</code> filters date values that are relative to a given date.',
    ),
  ),
  'TopBottomFilter?': type(TopBottomFilterSchema).and(
    type('unknown').describe(
      'A <code>TopBottomFilter</code> filters data to the top or bottom values for a given column.',
    ),
  ),
})
  .describe(
    '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'Filter' })

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(type(FilterSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'FilterList' })

export type FilterList = typeof FilterListSchema.infer

export const FilterVisualScopeSchema = type("'ALL_VISUALS' | 'SELECTED_VISUALS'").configure({
  ref: 'FilterVisualScope',
})

export type FilterVisualScope = typeof FilterVisualScopeSchema.infer

export const FilteredVisualsListSchema = type(type(ShortRestrictiveResourceIdSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'FilteredVisualsList' })

export type FilteredVisualsList = typeof FilteredVisualsListSchema.infer

export const SheetVisualScopingConfigurationSchema = type({
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The selected sheet that the filter is applied to.'),
  ),
  Scope: type(FilterVisualScopeSchema).and(
    type('unknown').describe(
      '<p>The scope of the applied entities. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_VISUALS</code> </p> </li> <li> <p> <code>SELECTED_VISUALS</code> </p> </li> </ul>',
    ),
  ),
  'VisualIds?': type(FilteredVisualsListSchema).and(
    type('unknown').describe('The selected visuals that the filter is applied to.'),
  ),
})
  .describe('The filter that is applied to the options.')
  .configure({ ref: 'SheetVisualScopingConfiguration' })

export type SheetVisualScopingConfiguration = typeof SheetVisualScopingConfigurationSchema.infer

export const SheetVisualScopingConfigurationsSchema = type(
  type(SheetVisualScopingConfigurationSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'SheetVisualScopingConfigurations' })

export type SheetVisualScopingConfigurations = typeof SheetVisualScopingConfigurationsSchema.infer

export const SelectedSheetsFilterScopeConfigurationSchema = type({
  'SheetVisualScopingConfigurations?': type(SheetVisualScopingConfigurationsSchema).and(
    type('unknown').describe(
      'The sheet ID and visual IDs of the sheet and visuals that the filter is applied to.',
    ),
  ),
})
  .describe(
    '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'SelectedSheetsFilterScopeConfiguration' })

export type SelectedSheetsFilterScopeConfiguration =
  typeof SelectedSheetsFilterScopeConfigurationSchema.infer

export const FilterScopeConfigurationSchema = type({
  'SelectedSheets?': type(SelectedSheetsFilterScopeConfigurationSchema).and(
    type('unknown').describe('The configuration for applying a filter to specific sheets.'),
  ),
})
  .describe(
    '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  )
  .configure({ ref: 'FilterScopeConfiguration' })

export type FilterScopeConfiguration = typeof FilterScopeConfigurationSchema.infer

export const CrossDatasetTypesSchema = type("'ALL_DATASETS' | 'SINGLE_DATASET'").configure({
  ref: 'CrossDatasetTypes',
})

export type CrossDatasetTypes = typeof CrossDatasetTypesSchema.infer

export const FilterGroupSchema = type({
  FilterGroupId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The value that uniquely identifies a <code>FilterGroup</code> within a dashboard, template, or analysis.',
    ),
  ),
  Filters: type(FilterListSchema).and(
    type('unknown').describe('The list of filters that are present in a <code>FilterGroup</code>.'),
  ),
  ScopeConfiguration: type(FilterScopeConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration that specifies what scope to apply to a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
    ),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('The status of the <code>FilterGroup</code>.'),
  ),
  CrossDataset: type(CrossDatasetTypesSchema).and(
    type('unknown').describe(
      '<p>The filter new feature which can apply filter group to all data sets. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_DATASETS</code> </p> </li> <li> <p> <code>SINGLE_DATASET</code> </p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  )
  .configure({ ref: 'FilterGroup' })

export type FilterGroup = typeof FilterGroupSchema.infer

export const FilterGroupListSchema = type(type(FilterGroupSchema).array())
  .and(type('unknown[] <= 2000'))
  .configure({ ref: 'FilterGroupList' })

export type FilterGroupList = typeof FilterGroupListSchema.infer

export const ColumnRoleSchema = type("'DIMENSION' | 'MEASURE'").configure({ ref: 'ColumnRole' })

export type ColumnRole = typeof ColumnRoleSchema.infer

export const ColumnConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(type('unknown').describe('The column.')),
  'FormatConfiguration?': type(FormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of a column.'),
  ),
  'Role?': type(ColumnRoleSchema).and(type('unknown').describe('The role of the column.')),
})
  .describe('The general configuration of a column.')
  .configure({ ref: 'ColumnConfiguration' })

export type ColumnConfiguration = typeof ColumnConfigurationSchema.infer

export const ColumnConfigurationListSchema = type(type(ColumnConfigurationSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'ColumnConfigurationList' })

export type ColumnConfigurationList = typeof ColumnConfigurationListSchema.infer

export const DefaultGridLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(GridLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('Determines the screen canvas size options for a grid layout.'),
  ),
})
  .describe('The options that determine the default settings for a grid layout configuration.')
  .configure({ ref: 'DefaultGridLayoutConfiguration' })

export type DefaultGridLayoutConfiguration = typeof DefaultGridLayoutConfigurationSchema.infer

export const DefaultFreeFormLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(FreeFormLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('Determines the screen canvas size options for a free-form layout.'),
  ),
})
  .describe('The options that determine the default settings of a free-form layout configuration.')
  .configure({ ref: 'DefaultFreeFormLayoutConfiguration' })

export type DefaultFreeFormLayoutConfiguration =
  typeof DefaultFreeFormLayoutConfigurationSchema.infer

export const DefaultInteractiveLayoutConfigurationSchema = type({
  'Grid?': type(DefaultGridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a grid layout configuration.',
    ),
  ),
  'FreeForm?': type(DefaultFreeFormLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings of a free-form layout configuration.',
    ),
  ),
})
  .describe('The options that determine the default settings for interactive layout configuration.')
  .configure({ ref: 'DefaultInteractiveLayoutConfiguration' })

export type DefaultInteractiveLayoutConfiguration =
  typeof DefaultInteractiveLayoutConfigurationSchema.infer

export const DefaultSectionBasedLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(SectionBasedLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'Determines the screen canvas size options for a section-based layout.',
    ),
  ),
})
  .describe(
    'The options that determine the default settings for a section-based layout configuration.',
  )
  .configure({ ref: 'DefaultSectionBasedLayoutConfiguration' })

export type DefaultSectionBasedLayoutConfiguration =
  typeof DefaultSectionBasedLayoutConfigurationSchema.infer

export const DefaultPaginatedLayoutConfigurationSchema = type({
  'SectionBased?': type(DefaultSectionBasedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a section-based layout configuration.',
    ),
  ),
})
  .describe('The options that determine the default settings for a paginated layout configuration.')
  .configure({ ref: 'DefaultPaginatedLayoutConfiguration' })

export type DefaultPaginatedLayoutConfiguration =
  typeof DefaultPaginatedLayoutConfigurationSchema.infer

export const DefaultNewSheetConfigurationSchema = type({
  'InteractiveLayoutConfiguration?': type(DefaultInteractiveLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for interactive layout configuration.',
    ),
  ),
  'PaginatedLayoutConfiguration?': type(DefaultPaginatedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a paginated layout configuration.',
    ),
  ),
  'SheetContentType?': type(SheetContentTypeSchema).and(
    type('unknown').describe('The option that determines the sheet content type.'),
  ),
})
  .describe('The configuration for default new sheet settings.')
  .configure({ ref: 'DefaultNewSheetConfiguration' })

export type DefaultNewSheetConfiguration = typeof DefaultNewSheetConfigurationSchema.infer

export const AnalysisDefaultsSchema = type({
  DefaultNewSheetConfiguration: type(DefaultNewSheetConfigurationSchema).and(
    type('unknown').describe('The configuration for default new sheet settings.'),
  ),
})
  .describe('The configuration for default analysis settings.')
  .configure({ ref: 'AnalysisDefaults' })

export type AnalysisDefaults = typeof AnalysisDefaultsSchema.infer

export const UnsupportedUserEditionExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedUserEditionException',
})

export type UnsupportedUserEditionException = typeof UnsupportedUserEditionExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateDashboardResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dashboard.')),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the dashboard, including the version number of the first version that is created.',
    ),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the dashboard creation request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateDashboardResponse' })

export type CreateDashboardResponse = typeof CreateDashboardResponseSchema.infer

export const DashboardSourceTemplateSchema = type({
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe('Dataset references.'),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})
  .describe('Dashboard source template.')
  .configure({ ref: 'DashboardSourceTemplate' })

export type DashboardSourceTemplate = typeof DashboardSourceTemplateSchema.infer

export const DashboardBehaviorSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'DashboardBehavior',
})

export type DashboardBehavior = typeof DashboardBehaviorSchema.infer

export const AdHocFilteringOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('Availability status.'),
  ),
})
  .describe('An ad hoc (one-time) filtering option.')
  .configure({ ref: 'AdHocFilteringOption' })

export type AdHocFilteringOption = typeof AdHocFilteringOptionSchema.infer

export const ExportToCSVOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('Availability status.'),
  ),
})
  .describe('Export to .csv option.')
  .configure({ ref: 'ExportToCSVOption' })

export type ExportToCSVOption = typeof ExportToCSVOptionSchema.infer

export const DashboardUIStateSchema = type("'EXPANDED' | 'COLLAPSED'").configure({
  ref: 'DashboardUIState',
})

export type DashboardUIState = typeof DashboardUIStateSchema.infer

export const SheetControlsOptionSchema = type({
  'VisibilityState?': type(DashboardUIStateSchema).and(
    type('unknown').describe('Visibility state.'),
  ),
})
  .describe('Sheet controls option.')
  .configure({ ref: 'SheetControlsOption' })

export type SheetControlsOption = typeof SheetControlsOptionSchema.infer

export const ExportHiddenFieldsOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the export hidden fields options of a dashbaord.'),
  ),
})
  .describe('Determines if hidden fields are included in an exported dashboard.')
  .configure({ ref: 'ExportHiddenFieldsOption' })

export type ExportHiddenFieldsOption = typeof ExportHiddenFieldsOptionSchema.infer

export const DashboardVisualPublishOptionsSchema = type({
  'ExportHiddenFieldsOption?': type(ExportHiddenFieldsOptionSchema).and(
    type('unknown').describe('Determines if hidden fields are included in an exported dashboard.'),
  ),
})
  .describe('The visual publish options of a visual in a dashboard')
  .configure({ ref: 'DashboardVisualPublishOptions' })

export type DashboardVisualPublishOptions = typeof DashboardVisualPublishOptionsSchema.infer

export const SheetLayoutElementMaximizationOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the sheet layout maximization options of a dashbaord.'),
  ),
})
  .describe('The sheet layout maximization options of a dashbaord.')
  .configure({ ref: 'SheetLayoutElementMaximizationOption' })

export type SheetLayoutElementMaximizationOption =
  typeof SheetLayoutElementMaximizationOptionSchema.infer

export const VisualMenuOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe("The availaiblity status of a visual's menu options."),
  ),
})
  .describe('The menu options for a visual.')
  .configure({ ref: 'VisualMenuOption' })

export type VisualMenuOption = typeof VisualMenuOptionSchema.infer

export const VisualAxisSortOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe("The availaiblity status of a visual's axis sort options."),
  ),
})
  .describe('The axis sort options for a visual.')
  .configure({ ref: 'VisualAxisSortOption' })

export type VisualAxisSortOption = typeof VisualAxisSortOptionSchema.infer

export const ExportWithHiddenFieldsOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the export with hidden fields options.'),
  ),
})
  .describe('Determines whether or not hidden fields are visible on exported dashbaords.')
  .configure({ ref: 'ExportWithHiddenFieldsOption' })

export type ExportWithHiddenFieldsOption = typeof ExportWithHiddenFieldsOptionSchema.infer

export const DataPointDrillUpDownOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the drill down options of data points.'),
  ),
})
  .describe('The drill down options for data points in a dashbaord.')
  .configure({ ref: 'DataPointDrillUpDownOption' })

export type DataPointDrillUpDownOption = typeof DataPointDrillUpDownOptionSchema.infer

export const DataPointMenuLabelOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the data point menu options.'),
  ),
})
  .describe('The data point menu options of a dashboard.')
  .configure({ ref: 'DataPointMenuLabelOption' })

export type DataPointMenuLabelOption = typeof DataPointMenuLabelOptionSchema.infer

export const DataPointTooltipOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the data point tool tip options.'),
  ),
})
  .describe('The data point tooltip options.')
  .configure({ ref: 'DataPointTooltipOption' })

export type DataPointTooltipOption = typeof DataPointTooltipOptionSchema.infer

export const ResourceIdSchema = type('string').configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const CreateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'IngestionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'IngestionId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateDataSetResponse' })

export type CreateDataSetResponse = typeof CreateDataSetResponseSchema.infer

export const RelationalTableCatalogSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RelationalTableCatalog' })

export type RelationalTableCatalog = typeof RelationalTableCatalogSchema.infer

export const RelationalTableSchemaSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RelationalTableSchema' })

export type RelationalTableSchema = typeof RelationalTableSchemaSchema.infer

export const RelationalTableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RelationalTableName' })

export type RelationalTableName = typeof RelationalTableNameSchema.infer

export const InputColumnDataTypeSchema = type(
  "'STRING' | 'INTEGER' | 'DECIMAL' | 'DATETIME' | 'BIT' | 'BOOLEAN' | 'JSON'",
).configure({ ref: 'InputColumnDataType' })

export type InputColumnDataType = typeof InputColumnDataTypeSchema.infer

export const InputColumnSchema = type({
  Name: type(ColumnNameSchema).and(
    type('unknown').describe('The name of this column in the underlying data source.'),
  ),
  Type: type(InputColumnDataTypeSchema).and(
    type('unknown').describe('The data type of the column.'),
  ),
})
  .describe('Metadata for a column that is used as the input of a transform operation.')
  .configure({ ref: 'InputColumn' })

export type InputColumn = typeof InputColumnSchema.infer

export const InputColumnListSchema = type(type(InputColumnSchema).array())
  .and(type('1 <= unknown[] <= 2048'))
  .configure({ ref: 'InputColumnList' })

export type InputColumnList = typeof InputColumnListSchema.infer

export const RelationalTableSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data source.'),
  ),
  'Catalog?': type(RelationalTableCatalogSchema).and(
    type('unknown').describe('The catalog associated with a table.'),
  ),
  'Schema?': type(RelationalTableSchemaSchema).and(
    type('unknown').describe(
      'The schema name. This name applies to certain relational database engines.',
    ),
  ),
  Name: type(RelationalTableNameSchema).and(
    type('unknown').describe('The name of the relational table.'),
  ),
  InputColumns: type(InputColumnListSchema).and(
    type('unknown').describe('The column schema of the table.'),
  ),
})
  .describe('A physical table type for relational data sources.')
  .configure({ ref: 'RelationalTable' })

export type RelationalTable = typeof RelationalTableSchema.infer

export const CustomSqlNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'CustomSqlName' })

export type CustomSqlName = typeof CustomSqlNameSchema.infer

export const SqlQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
  .configure({ ref: 'SqlQuery' })

export type SqlQuery = typeof SqlQuerySchema.infer

export const CustomSqlSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  Name: type(CustomSqlNameSchema).and(
    type('unknown').describe('A display name for the SQL query result.'),
  ),
  SqlQuery: type(SqlQuerySchema).and(type('unknown').describe('The SQL query.')),
  'Columns?': type(InputColumnListSchema).and(
    type('unknown').describe('The column schema from the SQL query result set.'),
  ),
})
  .describe('A physical table type built from the results of the custom SQL query.')
  .configure({ ref: 'CustomSql' })

export type CustomSql = typeof CustomSqlSchema.infer

export const FileFormatSchema = type("'CSV' | 'TSV' | 'CLF' | 'ELF' | 'XLSX' | 'JSON'").configure({
  ref: 'FileFormat',
})

export type FileFormat = typeof FileFormatSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1').configure({
  ref: 'PositiveInteger',
})

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const TextQualifierSchema = type("'DOUBLE_QUOTE' | 'SINGLE_QUOTE'").configure({
  ref: 'TextQualifier',
})

export type TextQualifier = typeof TextQualifierSchema.infer

export const DelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
  .configure({ ref: 'Delimiter' })

export type Delimiter = typeof DelimiterSchema.infer

export const UploadSettingsSchema = type({
  'Format?': type(FileFormatSchema).and(type('unknown').describe('File format.')),
  'StartFromRow?': type(PositiveIntegerSchema).and(
    type('unknown').describe('A row number to start reading data from.'),
  ),
  'ContainsHeader?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the file has a header row, or the files each have a header row.',
    ),
  ),
  'TextQualifier?': type(TextQualifierSchema).and(type('unknown').describe('Text qualifier.')),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe('The delimiter between values in the file.'),
  ),
})
  .describe('Information about the format for a source file or files.')
  .configure({ ref: 'UploadSettings' })

export type UploadSettings = typeof UploadSettingsSchema.infer

export const S3SourceSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data source.'),
  ),
  'UploadSettings?': type(UploadSettingsSchema).and(
    type('unknown').describe('Information about the format for the S3 source file or files.'),
  ),
  InputColumns: type(InputColumnListSchema).and(
    type('unknown').describe(
      "<p>A physical table type for an S3 data source.</p> <note> <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p> </note>",
    ),
  ),
})
  .describe('A physical table type for an S3 data source.')
  .configure({ ref: 'S3Source' })

export type S3Source = typeof S3SourceSchema.infer

export const PhysicalTableSchema = type({
  'RelationalTable?': type(RelationalTableSchema).and(
    type('unknown').describe('A physical table type for relational data sources.'),
  ),
  'CustomSql?': type(CustomSqlSchema).and(
    type('unknown').describe(
      'A physical table type built from the results of the custom SQL query.',
    ),
  ),
  'S3Source?': type(S3SourceSchema).and(
    type('unknown').describe('A physical table type for as S3 data source.'),
  ),
})
  .describe(
    'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'PhysicalTable' })

export type PhysicalTable = typeof PhysicalTableSchema.infer

export const LogicalTableAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'LogicalTableAlias' })

export type LogicalTableAlias = typeof LogicalTableAliasSchema.infer

export const ProjectedColumnListSchema = type(type(StringSchema).array())
  .and(type('1 <= unknown[] <= 2000'))
  .configure({ ref: 'ProjectedColumnList' })

export type ProjectedColumnList = typeof ProjectedColumnListSchema.infer

export const ProjectOperationSchema = type({
  ProjectedColumns: type(ProjectedColumnListSchema).and(
    type('unknown').describe('Projected columns.'),
  ),
})
  .describe(
    'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
  )
  .configure({ ref: 'ProjectOperation' })

export type ProjectOperation = typeof ProjectOperationSchema.infer

export const FilterOperationSchema = type({
  ConditionExpression: type(ExpressionSchema).and(
    type('unknown').describe(
      'An expression that must evaluate to a Boolean value. Rows for which the expression evaluates to true are kept in the dataset.',
    ),
  ),
})
  .describe('A transform operation that filters rows based on a condition.')
  .configure({ ref: 'FilterOperation' })

export type FilterOperation = typeof FilterOperationSchema.infer

export const ColumnIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ColumnId' })

export type ColumnId = typeof ColumnIdSchema.infer

export const CalculatedColumnSchema = type({
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('Column name.')),
  ColumnId: type(ColumnIdSchema).and(
    type('unknown').describe(
      'A unique ID to identify a calculated column. During a dataset update, if the column ID of a calculated column matches that of an existing calculated column, Amazon QuickSight preserves the existing calculated column.',
    ),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('An expression that defines the calculated column.'),
  ),
})
  .describe('A calculated column for a dataset.')
  .configure({ ref: 'CalculatedColumn' })

export type CalculatedColumn = typeof CalculatedColumnSchema.infer

export const CalculatedColumnListSchema = type(type(CalculatedColumnSchema).array())
  .and(type('1 <= unknown[] <= 128'))
  .configure({ ref: 'CalculatedColumnList' })

export type CalculatedColumnList = typeof CalculatedColumnListSchema.infer

export const CreateColumnsOperationSchema = type({
  Columns: type(CalculatedColumnListSchema).and(
    type('unknown').describe('Calculated columns to create.'),
  ),
})
  .describe(
    'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
  )
  .configure({ ref: 'CreateColumnsOperation' })

export type CreateColumnsOperation = typeof CreateColumnsOperationSchema.infer

export const RenameColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The name of the column to be renamed.'),
  ),
  NewColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The new name for the column.'),
  ),
})
  .describe('A transform operation that renames a column.')
  .configure({ ref: 'RenameColumnOperation' })

export type RenameColumnOperation = typeof RenameColumnOperationSchema.infer

export const ColumnDataTypeSchema = type("'STRING' | 'INTEGER' | 'DECIMAL' | 'DATETIME'").configure(
  { ref: 'ColumnDataType' },
)

export type ColumnDataType = typeof ColumnDataTypeSchema.infer

export const TypeCastFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'TypeCastFormat' })

export type TypeCastFormat = typeof TypeCastFormatSchema.infer

export const CastColumnTypeOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('Column name.')),
  NewColumnType: type(ColumnDataTypeSchema).and(type('unknown').describe('New column data type.')),
  'Format?': type(TypeCastFormatSchema).and(
    type('unknown').describe(
      'When casting a column from string to datetime type, you can supply a string in a format supported by Amazon QuickSight to denote the source data format.',
    ),
  ),
})
  .describe('A transform operation that casts a column to a different type.')
  .configure({ ref: 'CastColumnTypeOperation' })

export type CastColumnTypeOperation = typeof CastColumnTypeOperationSchema.infer

export const GeoSpatialDataRoleSchema = type(
  "'COUNTRY' | 'STATE' | 'COUNTY' | 'CITY' | 'POSTCODE' | 'LONGITUDE' | 'LATITUDE'",
).configure({ ref: 'GeoSpatialDataRole' })

export type GeoSpatialDataRole = typeof GeoSpatialDataRoleSchema.infer

export const ColumnDescriptiveTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'ColumnDescriptiveText' })

export type ColumnDescriptiveText = typeof ColumnDescriptiveTextSchema.infer

export const ColumnDescriptionSchema = type({
  'Text?': type(ColumnDescriptiveTextSchema).and(
    type('unknown').describe('The text of a description for a column.'),
  ),
})
  .describe('Metadata that contains a description for a column.')
  .configure({ ref: 'ColumnDescription' })

export type ColumnDescription = typeof ColumnDescriptionSchema.infer

export const ColumnTagSchema = type({
  'ColumnGeographicRole?': type(GeoSpatialDataRoleSchema).and(
    type('unknown').describe('A geospatial role for a column.'),
  ),
  'ColumnDescription?': type(ColumnDescriptionSchema).and(
    type('unknown').describe('A description for a column.'),
  ),
})
  .describe(
    'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'ColumnTag' })

export type ColumnTag = typeof ColumnTagSchema.infer

export const ColumnTagListSchema = type(type(ColumnTagSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'ColumnTagList' })

export type ColumnTagList = typeof ColumnTagListSchema.infer

export const TagColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The column that this operation acts on.'),
  ),
  Tags: type(ColumnTagListSchema).and(
    type('unknown').describe(
      '<p>The dataset column tag, currently only used for geospatial type tagging.</p> <note> <p>This is not tags for the Amazon Web Services tagging feature.</p> </note>',
    ),
  ),
})
  .describe('A transform operation that tags a column with additional information.')
  .configure({ ref: 'TagColumnOperation' })

export type TagColumnOperation = typeof TagColumnOperationSchema.infer

export const ColumnTagNameSchema = type(
  "'COLUMN_GEOGRAPHIC_ROLE' | 'COLUMN_DESCRIPTION'",
).configure({ ref: 'ColumnTagName' })

export type ColumnTagName = typeof ColumnTagNameSchema.infer

export const ColumnTagNamesSchema = type(ColumnTagNameSchema)
  .array()
  .configure({ ref: 'ColumnTagNames' })

export type ColumnTagNames = typeof ColumnTagNamesSchema.infer

export const UntagColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The column that this operation acts on.'),
  ),
  TagNames: type(ColumnTagNamesSchema).and(
    type('unknown').describe('The column tags to remove from this column.'),
  ),
})
  .describe('A transform operation that removes tags associated with a column.')
  .configure({ ref: 'UntagColumnOperation' })

export type UntagColumnOperation = typeof UntagColumnOperationSchema.infer

export const TransformOperationSchema = type({
  'ProjectOperation?': type(ProjectOperationSchema).and(
    type('unknown').describe(
      'An operation that projects columns. Operations that come after a projection can only refer to projected columns.',
    ),
  ),
  'FilterOperation?': type(FilterOperationSchema).and(
    type('unknown').describe('An operation that filters rows based on some condition.'),
  ),
  'CreateColumnsOperation?': type(CreateColumnsOperationSchema).and(
    type('unknown').describe(
      'An operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
    ),
  ),
  'RenameColumnOperation?': type(RenameColumnOperationSchema).and(
    type('unknown').describe('An operation that renames a column.'),
  ),
  'CastColumnTypeOperation?': type(CastColumnTypeOperationSchema).and(
    type('unknown').describe('A transform operation that casts a column to a different type.'),
  ),
  'TagColumnOperation?': type(TagColumnOperationSchema).and(
    type('unknown').describe('An operation that tags a column with additional information.'),
  ),
  'UntagColumnOperation?': UntagColumnOperationSchema,
})
  .describe(
    'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'TransformOperation' })

export type TransformOperation = typeof TransformOperationSchema.infer

export const TransformOperationListSchema = type(type(TransformOperationSchema).array())
  .and(type('1 <= unknown[] <= 2048'))
  .configure({ ref: 'TransformOperationList' })

export type TransformOperationList = typeof TransformOperationListSchema.infer

export const LogicalTableIdSchema = type('string')
  .and(/[0-9a-zA-Z-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'LogicalTableId' })

export type LogicalTableId = typeof LogicalTableIdSchema.infer

export const JoinKeyPropertiesSchema = type({
  'UniqueKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates that a row in a table is uniquely identified by the columns in a join key. This is used by Amazon QuickSight to optimize query performance.',
    ),
  ),
})
  .describe('Properties associated with the columns participating in a join.')
  .configure({ ref: 'JoinKeyProperties' })

export type JoinKeyProperties = typeof JoinKeyPropertiesSchema.infer

export const JoinTypeSchema = type("'INNER' | 'OUTER' | 'LEFT' | 'RIGHT'").configure({
  ref: 'JoinType',
})

export type JoinType = typeof JoinTypeSchema.infer

export const OnClauseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'OnClause' })

export type OnClause = typeof OnClauseSchema.infer

export const JoinInstructionSchema = type({
  LeftOperand: type(LogicalTableIdSchema).and(
    type('unknown').describe('The operand on the left side of a join.'),
  ),
  RightOperand: type(LogicalTableIdSchema).and(
    type('unknown').describe('The operand on the right side of a join.'),
  ),
  'LeftJoinKeyProperties?': type(JoinKeyPropertiesSchema).and(
    type('unknown').describe('Join key properties of the left operand.'),
  ),
  'RightJoinKeyProperties?': type(JoinKeyPropertiesSchema).and(
    type('unknown').describe('Join key properties of the right operand.'),
  ),
  Type: type(JoinTypeSchema).and(type('unknown').describe('The type of join that it is.')),
  OnClause: type(OnClauseSchema).and(
    type('unknown').describe(
      'The join instructions provided in the <code>ON</code> clause of a join.',
    ),
  ),
})
  .describe('The instructions associated with a join. ')
  .configure({ ref: 'JoinInstruction' })

export type JoinInstruction = typeof JoinInstructionSchema.infer

export const PhysicalTableIdSchema = type('string')
  .and(/[0-9a-zA-Z-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'PhysicalTableId' })

export type PhysicalTableId = typeof PhysicalTableIdSchema.infer

export const LogicalTableSourceSchema = type({
  'JoinInstruction?': type(JoinInstructionSchema).and(
    type('unknown').describe('Specifies the result of a join of two logical tables.'),
  ),
  'PhysicalTableId?': type(PhysicalTableIdSchema).and(
    type('unknown').describe('Physical table ID.'),
  ),
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the parent dataset.'),
  ),
})
  .describe(
    'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'LogicalTableSource' })

export type LogicalTableSource = typeof LogicalTableSourceSchema.infer

export const LogicalTableSchema = type({
  Alias: type(LogicalTableAliasSchema).and(
    type('unknown').describe('A display name for the logical table.'),
  ),
  'DataTransforms?': type(TransformOperationListSchema).and(
    type('unknown').describe(
      'Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. ',
    ),
  ),
  Source: type(LogicalTableSourceSchema).and(
    type('unknown').describe('Source of this logical table.'),
  ),
})
  .describe(
    'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
  )
  .configure({ ref: 'LogicalTable' })

export type LogicalTable = typeof LogicalTableSchema.infer

export const ColumnGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ColumnGroupName' })

export type ColumnGroupName = typeof ColumnGroupNameSchema.infer

export const GeoSpatialCountryCodeSchema = type("'US'").configure({ ref: 'GeoSpatialCountryCode' })

export type GeoSpatialCountryCode = typeof GeoSpatialCountryCodeSchema.infer

export const ColumnListSchema = type(type(ColumnNameSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'ColumnList' })

export type ColumnList = typeof ColumnListSchema.infer

export const GeoSpatialColumnGroupSchema = type({
  Name: type(ColumnGroupNameSchema).and(
    type('unknown').describe('A display name for the hierarchy.'),
  ),
  'CountryCode?': type(GeoSpatialCountryCodeSchema).and(type('unknown').describe('Country code.')),
  Columns: type(ColumnListSchema).and(type('unknown').describe('Columns in this hierarchy.')),
})
  .describe('Geospatial column group that denotes a hierarchy.')
  .configure({ ref: 'GeoSpatialColumnGroup' })

export type GeoSpatialColumnGroup = typeof GeoSpatialColumnGroupSchema.infer

export const ColumnGroupSchema = type({
  'GeoSpatialColumnGroup?': type(GeoSpatialColumnGroupSchema).and(
    type('unknown').describe('Geospatial column group that denotes a hierarchy.'),
  ),
})
  .describe(
    'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'ColumnGroup' })

export type ColumnGroup = typeof ColumnGroupSchema.infer

export const FieldFolderDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'FieldFolderDescription' })

export type FieldFolderDescription = typeof FieldFolderDescriptionSchema.infer

export const FolderColumnListSchema = type(type(StringSchema).array())
  .and(type('unknown[] <= 5000'))
  .configure({ ref: 'FolderColumnList' })

export type FolderColumnList = typeof FolderColumnListSchema.infer

export const FieldFolderSchema = type({
  'description?': type(FieldFolderDescriptionSchema).and(
    type('unknown').describe('The description for a field folder.'),
  ),
  'columns?': type(FolderColumnListSchema).and(
    type('unknown').describe('A folder has a list of columns. A column can only be in one folder.'),
  ),
})
  .describe('A FieldFolder element is a folder that contains fields and nested subfolders.')
  .configure({ ref: 'FieldFolder' })

export type FieldFolder = typeof FieldFolderSchema.infer

export const RowLevelPermissionPolicySchema = type("'GRANT_ACCESS' | 'DENY_ACCESS'").configure({
  ref: 'RowLevelPermissionPolicy',
})

export type RowLevelPermissionPolicy = typeof RowLevelPermissionPolicySchema.infer

export const RowLevelPermissionFormatVersionSchema = type("'VERSION_1' | 'VERSION_2'").configure({
  ref: 'RowLevelPermissionFormatVersion',
})

export type RowLevelPermissionFormatVersion = typeof RowLevelPermissionFormatVersionSchema.infer

export const StatusSchema = type("'ENABLED' | 'DISABLED'").configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const SessionTagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'SessionTagKey' })

export type SessionTagKey = typeof SessionTagKeySchema.infer

export const RowLevelPermissionTagDelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'RowLevelPermissionTagDelimiter' })

export type RowLevelPermissionTagDelimiter = typeof RowLevelPermissionTagDelimiterSchema.infer

export const SessionTagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SessionTagValue' })

export type SessionTagValue = typeof SessionTagValueSchema.infer

export const RowLevelPermissionTagRuleSchema = type({
  TagKey: type(SessionTagKeySchema).and(type('unknown').describe('The unique key for a tag.')),
  ColumnName: type(StringSchema).and(
    type('unknown').describe('The column name that a tag key is assigned to.'),
  ),
  'TagMultiValueDelimiter?': type(RowLevelPermissionTagDelimiterSchema).and(
    type('unknown').describe(
      'A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.',
    ),
  ),
  'MatchAllValue?': type(SessionTagValueSchema).and(
    type('unknown').describe(
      'A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.',
    ),
  ),
})
  .describe('A set of rules associated with a tag.')
  .configure({ ref: 'RowLevelPermissionTagRule' })

export type RowLevelPermissionTagRule = typeof RowLevelPermissionTagRuleSchema.infer

export const RowLevelPermissionTagRuleListSchema = type(
  type(RowLevelPermissionTagRuleSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'RowLevelPermissionTagRuleList' })

export type RowLevelPermissionTagRuleList = typeof RowLevelPermissionTagRuleListSchema.infer

export const RowLevelPermissionTagRuleConfigurationSchema = type(type(SessionTagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'RowLevelPermissionTagRuleConfiguration' })

export type RowLevelPermissionTagRuleConfiguration =
  typeof RowLevelPermissionTagRuleConfigurationSchema.infer

export const RowLevelPermissionTagRuleConfigurationListSchema = type(
  type(RowLevelPermissionTagRuleConfigurationSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'RowLevelPermissionTagRuleConfigurationList' })

export type RowLevelPermissionTagRuleConfigurationList =
  typeof RowLevelPermissionTagRuleConfigurationListSchema.infer

export const PrincipalListSchema = type(type(StringSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'PrincipalList' })

export type PrincipalList = typeof PrincipalListSchema.infer

export const ColumnNameListSchema = type(type(StringSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ColumnNameList' })

export type ColumnNameList = typeof ColumnNameListSchema.infer

export const ColumnLevelPermissionRuleSchema = type({
  'Principals?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.',
    ),
  ),
  'ColumnNames?': type(ColumnNameListSchema).and(
    type('unknown').describe('An array of column names.'),
  ),
})
  .describe(
    'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
  )
  .configure({ ref: 'ColumnLevelPermissionRule' })

export type ColumnLevelPermissionRule = typeof ColumnLevelPermissionRuleSchema.infer

export const CreateDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of creating the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateDataSourceResponse' })

export type CreateDataSourceResponse = typeof CreateDataSourceResponseSchema.infer

export const DomainSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const AmazonElasticsearchParametersSchema = type({
  Domain: type(DomainSchema).and(type('unknown').describe('The OpenSearch domain.')),
})
  .describe('The parameters for OpenSearch.')
  .configure({ ref: 'AmazonElasticsearchParameters' })

export type AmazonElasticsearchParameters = typeof AmazonElasticsearchParametersSchema.infer

export const WorkGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'WorkGroup' })

export type WorkGroup = typeof WorkGroupSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const AthenaParametersSchema = type({
  'WorkGroup?': type(WorkGroupSchema).and(
    type('unknown').describe('The workgroup that Amazon Athena uses.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.',
    ),
  ),
})
  .describe('Parameters for Amazon Athena.')
  .configure({ ref: 'AthenaParameters' })

export type AthenaParameters = typeof AthenaParametersSchema.infer

export const HostSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Host' })

export type Host = typeof HostSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535').configure({
  ref: 'Port',
})

export type Port = typeof PortSchema.infer

export const DatabaseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const AuroraParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('Parameters for Amazon Aurora.')
  .configure({ ref: 'AuroraParameters' })

export type AuroraParameters = typeof AuroraParametersSchema.infer

export const AuroraPostgreSqlParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The Amazon Aurora PostgreSQL-Compatible host to connect to.'),
  ),
  Port: type(PortSchema).and(
    type('unknown').describe('The port that Amazon Aurora PostgreSQL is listening on.'),
  ),
  Database: type(DatabaseSchema).and(
    type('unknown').describe('The Amazon Aurora PostgreSQL database to connect to.'),
  ),
})
  .describe('Parameters for Amazon Aurora PostgreSQL-Compatible Edition.')
  .configure({ ref: 'AuroraPostgreSqlParameters' })

export type AuroraPostgreSqlParameters = typeof AuroraPostgreSqlParametersSchema.infer

export const DataSetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DataSetName' })

export type DataSetName = typeof DataSetNameSchema.infer

export const AwsIotAnalyticsParametersSchema = type({
  DataSetName: type(DataSetNameSchema).and(type('unknown').describe('Dataset name.')),
})
  .describe('The parameters for IoT Analytics.')
  .configure({ ref: 'AwsIotAnalyticsParameters' })

export type AwsIotAnalyticsParameters = typeof AwsIotAnalyticsParametersSchema.infer

export const SiteBaseUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'SiteBaseUrl' })

export type SiteBaseUrl = typeof SiteBaseUrlSchema.infer

export const JiraParametersSchema = type({
  SiteBaseUrl: type(SiteBaseUrlSchema).and(
    type('unknown').describe('The base URL of the Jira site.'),
  ),
})
  .describe('The parameters for Jira.')
  .configure({ ref: 'JiraParameters' })

export type JiraParameters = typeof JiraParametersSchema.infer

export const MariaDbParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for MariaDB.')
  .configure({ ref: 'MariaDbParameters' })

export type MariaDbParameters = typeof MariaDbParametersSchema.infer

export const MySqlParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for MySQL.')
  .configure({ ref: 'MySqlParameters' })

export type MySqlParameters = typeof MySqlParametersSchema.infer

export const OracleParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('An Oracle host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for Oracle.')
  .configure({ ref: 'OracleParameters' })

export type OracleParameters = typeof OracleParametersSchema.infer

export const PostgreSqlParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for PostgreSQL.')
  .configure({ ref: 'PostgreSqlParameters' })

export type PostgreSqlParameters = typeof PostgreSqlParametersSchema.infer

export const CatalogSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Catalog' })

export type Catalog = typeof CatalogSchema.infer

export const PrestoParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Catalog: type(CatalogSchema).and(type('unknown').describe('Catalog.')),
})
  .describe('The parameters for Presto.')
  .configure({ ref: 'PrestoParameters' })

export type PrestoParameters = typeof PrestoParametersSchema.infer

export const InstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'InstanceId' })

export type InstanceId = typeof InstanceIdSchema.infer

export const RdsParametersSchema = type({
  InstanceId: type(InstanceIdSchema).and(type('unknown').describe('Instance ID.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for Amazon RDS.')
  .configure({ ref: 'RdsParameters' })

export type RdsParameters = typeof RdsParametersSchema.infer

export const OptionalPortSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'OptionalPort',
})

export type OptionalPort = typeof OptionalPortSchema.infer

export const ClusterIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClusterId' })

export type ClusterId = typeof ClusterIdSchema.infer

export const RedshiftParametersSchema = type({
  'Host?': type(HostSchema).and(
    type('unknown').describe(
      'Host. This field can be blank if <code>ClusterId</code> is provided.',
    ),
  ),
  'Port?': type(OptionalPortSchema).and(
    type('unknown').describe(
      'Port. This field can be blank if the <code>ClusterId</code> is provided.',
    ),
  ),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe(
      'Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are provided.',
    ),
  ),
})
  .describe(
    'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
  )
  .configure({ ref: 'RedshiftParameters' })

export type RedshiftParameters = typeof RedshiftParametersSchema.infer

export const S3BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3Bucket' })

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3Key' })

export type S3Key = typeof S3KeySchema.infer

export const ManifestFileLocationSchema = type({
  Bucket: type(S3BucketSchema).and(type('unknown').describe('Amazon S3 bucket.')),
  Key: type(S3KeySchema).and(type('unknown').describe('Amazon S3 key that identifies an object.')),
})
  .describe('Amazon S3 manifest file location.')
  .configure({ ref: 'ManifestFileLocation' })

export type ManifestFileLocation = typeof ManifestFileLocationSchema.infer

export const S3ParametersSchema = type({
  ManifestFileLocation: type(ManifestFileLocationSchema).and(
    type('unknown').describe(
      'Location of the Amazon S3 manifest file. This is NULL if the manifest file was uploaded into Amazon QuickSight.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.',
    ),
  ),
})
  .describe('The parameters for S3.')
  .configure({ ref: 'S3Parameters' })

export type S3Parameters = typeof S3ParametersSchema.infer

export const ServiceNowParametersSchema = type({
  SiteBaseUrl: type(SiteBaseUrlSchema).and(type('unknown').describe('URL of the base site.')),
})
  .describe('The parameters for ServiceNow.')
  .configure({ ref: 'ServiceNowParameters' })

export type ServiceNowParameters = typeof ServiceNowParametersSchema.infer

export const WarehouseSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Warehouse' })

export type Warehouse = typeof WarehouseSchema.infer

export const SnowflakeParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
  Warehouse: type(WarehouseSchema).and(type('unknown').describe('Warehouse.')),
})
  .describe('The parameters for Snowflake.')
  .configure({ ref: 'SnowflakeParameters' })

export type SnowflakeParameters = typeof SnowflakeParametersSchema.infer

export const SparkParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
})
  .describe('The parameters for Spark.')
  .configure({ ref: 'SparkParameters' })

export type SparkParameters = typeof SparkParametersSchema.infer

export const SqlServerParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for SQL Server.')
  .configure({ ref: 'SqlServerParameters' })

export type SqlServerParameters = typeof SqlServerParametersSchema.infer

export const TeradataParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
})
  .describe('The parameters for Teradata.')
  .configure({ ref: 'TeradataParameters' })

export type TeradataParameters = typeof TeradataParametersSchema.infer

export const QuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const TwitterParametersSchema = type({
  Query: type(QuerySchema).and(type('unknown').describe('Twitter query string.')),
  MaxRows: type(PositiveIntegerSchema).and(
    type('unknown').describe('Maximum number of rows to query Twitter.'),
  ),
})
  .describe('The parameters for Twitter.')
  .configure({ ref: 'TwitterParameters' })

export type TwitterParameters = typeof TwitterParametersSchema.infer

export const AmazonOpenSearchParametersSchema = type({
  Domain: type(DomainSchema).and(type('unknown').describe('The OpenSearch domain.')),
})
  .describe('The parameters for OpenSearch.')
  .configure({ ref: 'AmazonOpenSearchParameters' })

export type AmazonOpenSearchParameters = typeof AmazonOpenSearchParametersSchema.infer

export const ExasolParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The hostname or IP address of the Exasol data source.'),
  ),
  Port: type(PortSchema).and(type('unknown').describe('The port for the Exasol data source.')),
})
  .describe('The required parameters for connecting to an Exasol data source.')
  .configure({ ref: 'ExasolParameters' })

export type ExasolParameters = typeof ExasolParametersSchema.infer

export const SqlEndpointPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'SqlEndpointPath' })

export type SqlEndpointPath = typeof SqlEndpointPathSchema.infer

export const DatabricksParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The host name of the Databricks data source.'),
  ),
  Port: type(PortSchema).and(type('unknown').describe('The port for the Databricks data source.')),
  SqlEndpointPath: type(SqlEndpointPathSchema).and(
    type('unknown').describe('The HTTP path of the Databricks data source.'),
  ),
})
  .describe('The required parameters that are needed to connect to a Databricks data source.')
  .configure({ ref: 'DatabricksParameters' })

export type DatabricksParameters = typeof DatabricksParametersSchema.infer

export const UsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Username' })

export type Username = typeof UsernameSchema.infer

export const PasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Password' })

export type Password = typeof PasswordSchema.infer

export const DataSourceParametersSchema = type({
  'AmazonElasticsearchParameters?': type(AmazonElasticsearchParametersSchema).and(
    type('unknown').describe('The parameters for OpenSearch.'),
  ),
  'AthenaParameters?': type(AthenaParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Athena.'),
  ),
  'AuroraParameters?': type(AuroraParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Aurora MySQL.'),
  ),
  'AuroraPostgreSqlParameters?': type(AuroraPostgreSqlParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Aurora.'),
  ),
  'AwsIotAnalyticsParameters?': type(AwsIotAnalyticsParametersSchema).and(
    type('unknown').describe('The parameters for IoT Analytics.'),
  ),
  'JiraParameters?': type(JiraParametersSchema).and(
    type('unknown').describe('The parameters for Jira.'),
  ),
  'MariaDbParameters?': type(MariaDbParametersSchema).and(
    type('unknown').describe('The parameters for MariaDB.'),
  ),
  'MySqlParameters?': type(MySqlParametersSchema).and(
    type('unknown').describe('The parameters for MySQL.'),
  ),
  'OracleParameters?': type(OracleParametersSchema).and(
    type('unknown').describe('The parameters for Oracle.'),
  ),
  'PostgreSqlParameters?': type(PostgreSqlParametersSchema).and(
    type('unknown').describe('The parameters for PostgreSQL.'),
  ),
  'PrestoParameters?': type(PrestoParametersSchema).and(
    type('unknown').describe('The parameters for Presto.'),
  ),
  'RdsParameters?': type(RdsParametersSchema).and(
    type('unknown').describe('The parameters for Amazon RDS.'),
  ),
  'RedshiftParameters?': type(RedshiftParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Redshift.'),
  ),
  'S3Parameters?': type(S3ParametersSchema).and(type('unknown').describe('The parameters for S3.')),
  'ServiceNowParameters?': type(ServiceNowParametersSchema).and(
    type('unknown').describe('The parameters for ServiceNow.'),
  ),
  'SnowflakeParameters?': type(SnowflakeParametersSchema).and(
    type('unknown').describe('The parameters for Snowflake.'),
  ),
  'SparkParameters?': type(SparkParametersSchema).and(
    type('unknown').describe('The parameters for Spark.'),
  ),
  'SqlServerParameters?': type(SqlServerParametersSchema).and(
    type('unknown').describe('The parameters for SQL Server.'),
  ),
  'TeradataParameters?': type(TeradataParametersSchema).and(
    type('unknown').describe('The parameters for Teradata.'),
  ),
  'TwitterParameters?': type(TwitterParametersSchema).and(
    type('unknown').describe('The parameters for Twitter.'),
  ),
  'AmazonOpenSearchParameters?': type(AmazonOpenSearchParametersSchema).and(
    type('unknown').describe('The parameters for OpenSearch.'),
  ),
  'ExasolParameters?': type(ExasolParametersSchema).and(
    type('unknown').describe('The parameters for Exasol.'),
  ),
  'DatabricksParameters?': type(DatabricksParametersSchema).and(
    type('unknown').describe(
      'The required parameters that are needed to connect to a Databricks data source.',
    ),
  ),
})
  .describe(
    'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'DataSourceParameters' })

export type DataSourceParameters = typeof DataSourceParametersSchema.infer

export const DataSourceParametersListSchema = type(type(DataSourceParametersSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'DataSourceParametersList' })

export type DataSourceParametersList = typeof DataSourceParametersListSchema.infer

export const CredentialPairSchema = type({
  Username: type(UsernameSchema).and(type('unknown').describe('User name.')),
  Password: type(PasswordSchema).and(type('unknown').describe('Password.')),
  'AlternateDataSourceParameters?': type(DataSourceParametersListSchema).and(
    type('unknown').describe(
      "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the <code>AlternateDataSourceParameters</code> list is null, the <code>DataSourceParameters</code> originally used with these <code>Credentials</code> is automatically allowed.",
    ),
  ),
})
  .describe('The combination of user name and password that are used as credentials.')
  .configure({ ref: 'CredentialPair' })

export type CredentialPair = typeof CredentialPairSchema.infer

export const CopySourceArnSchema = type('string')
  .and(/^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\/.+/)
  .configure({ ref: 'CopySourceArn' })

export type CopySourceArn = typeof CopySourceArnSchema.infer

export const SecretArnSchema = type('string')
  .and(/^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'SecretArn' })

export type SecretArn = typeof SecretArnSchema.infer

export const RestrictiveResourceIdSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RestrictiveResourceId' })

export type RestrictiveResourceId = typeof RestrictiveResourceIdSchema.infer

export const CreateFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the newly created folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The folder ID for the newly created folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The request ID for the newly created folder.'),
  ),
}).configure({ ref: 'CreateFolderResponse' })

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const MemberTypeSchema = type("'DASHBOARD' | 'ANALYSIS' | 'DATASET'").configure({
  ref: 'MemberType',
})

export type MemberType = typeof MemberTypeSchema.infer

export const FolderMemberSchema = type({
  'MemberId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of an asset in the folder.'),
  ),
  'MemberType?': type(MemberTypeSchema).and(
    type('unknown').describe('The type of asset that it is.'),
  ),
})
  .describe('An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.')
  .configure({ ref: 'FolderMember' })

export type FolderMember = typeof FolderMemberSchema.infer

export const CreateFolderMembershipResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderMember?': type(FolderMemberSchema).and(
    type('unknown').describe('Information about the member in the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateFolderMembershipResponse' })

export type CreateFolderMembershipResponse = typeof CreateFolderMembershipResponseSchema.infer

export const GroupNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'GroupName' })

export type GroupName = typeof GroupNameSchema.infer

export const GroupDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'GroupDescription' })

export type GroupDescription = typeof GroupDescriptionSchema.infer

export const GroupSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the group.'),
  ),
  'GroupName?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('The group description.'),
  ),
  'PrincipalId?': type(StringSchema).and(
    type('unknown').describe('The principal ID of the group.'),
  ),
})
  .describe(
    'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
  )
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const CreateGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})
  .describe('The response object for this operation.')
  .configure({ ref: 'CreateGroupResponse' })

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const GroupMemberNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'GroupMemberName' })

export type GroupMemberName = typeof GroupMemberNameSchema.infer

export const GroupMemberSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the group member (user).'),
  ),
  'MemberName?': type(GroupMemberNameSchema).and(
    type('unknown').describe('The name of the group member (user).'),
  ),
})
  .describe(
    "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
  )
  .configure({ ref: 'GroupMember' })

export type GroupMember = typeof GroupMemberSchema.infer

export const CreateGroupMembershipResponseSchema = type({
  'GroupMember?': type(GroupMemberSchema).and(type('unknown').describe('The group member.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateGroupMembershipResponse' })

export type CreateGroupMembershipResponse = typeof CreateGroupMembershipResponseSchema.infer

export const IAMPolicyAssignmentNameSchema = type('string')
  .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'IAMPolicyAssignmentName' })

export type IAMPolicyAssignmentName = typeof IAMPolicyAssignmentNameSchema.infer

export const AssignmentStatusSchema = type("'ENABLED' | 'DRAFT' | 'DISABLED'").configure({
  ref: 'AssignmentStatus',
})

export type AssignmentStatus = typeof AssignmentStatusSchema.infer

export const IdentityNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'IdentityName' })

export type IdentityName = typeof IdentityNameSchema.infer

export const IdentityNameListSchema = type(IdentityNameSchema)
  .array()
  .configure({ ref: 'IdentityNameList' })

export type IdentityNameList = typeof IdentityNameListSchema.infer

export const IdentityMapSchema = type({ '[string]': IdentityNameListSchema }).configure({
  ref: 'IdentityMap',
})

export type IdentityMap = typeof IdentityMapSchema.infer

export const CreateIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe(
      'The name of the assignment. This name must be unique within the Amazon Web Services account.',
    ),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('The ID for the assignment.')),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy that is applied to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateIAMPolicyAssignmentResponse' })

export type CreateIAMPolicyAssignmentResponse = typeof CreateIAMPolicyAssignmentResponseSchema.infer

export const ConcurrentUpdatingExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentUpdatingException',
})

export type ConcurrentUpdatingException = typeof ConcurrentUpdatingExceptionSchema.infer

export const IngestionStatusSchema = type(
  "'INITIALIZED' | 'QUEUED' | 'RUNNING' | 'FAILED' | 'COMPLETED' | 'CANCELLED'",
).configure({ ref: 'IngestionStatus' })

export type IngestionStatus = typeof IngestionStatusSchema.infer

export const CreateIngestionResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data ingestion.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('An ID for the ingestion.')),
  'IngestionStatus?': type(IngestionStatusSchema).and(
    type('unknown').describe('The ingestion status.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateIngestionResponse' })

export type CreateIngestionResponse = typeof CreateIngestionResponseSchema.infer

export const NamespaceStatusSchema = type(
  "'CREATED' | 'CREATING' | 'DELETING' | 'RETRYABLE_FAILURE' | 'NON_RETRYABLE_FAILURE'",
).configure({ ref: 'NamespaceStatus' })

export type NamespaceStatus = typeof NamespaceStatusSchema.infer

export const IdentityStoreSchema = type("'QUICKSIGHT'").configure({ ref: 'IdentityStore' })

export type IdentityStore = typeof IdentityStoreSchema.infer

export const CreateNamespaceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the Amazon QuickSight namespace you created. '),
  ),
  'Name?': type(NamespaceSchema).and(
    type('unknown').describe('The name of the new namespace that you created.'),
  ),
  'CapacityRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region; that you want to use for the free SPICE capacity for the new namespace. This is set to the region that you run CreateNamespace in. ',
    ),
  ),
  'CreationStatus?': type(NamespaceStatusSchema).and(
    type('unknown').describe(
      'The status of the creation of the namespace. This is an asynchronous process. A status of <code>CREATED</code> means that your namespace is ready to use. If an error occurs, it indicates if the process is <code>retryable</code> or <code>non-retryable</code>. In the case of a non-retryable error, refer to the error message for follow-up tasks.',
    ),
  ),
  'IdentityStore?': type(IdentityStoreSchema).and(
    type('unknown').describe(
      'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'CreateNamespaceResponse' })

export type CreateNamespaceResponse = typeof CreateNamespaceResponseSchema.infer

export const CreateRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
}).configure({ ref: 'CreateRefreshScheduleResponse' })

export type CreateRefreshScheduleResponse = typeof CreateRefreshScheduleResponseSchema.infer

export const RefreshIntervalSchema = type(
  "'MINUTE15' | 'MINUTE30' | 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY'",
).configure({ ref: 'RefreshInterval' })

export type RefreshInterval = typeof RefreshIntervalSchema.infer

export const DayOfWeekSchema = type(
  "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
).configure({ ref: 'DayOfWeek' })

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const DayOfMonthSchema = type('string')
  .and(/^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
  .configure({ ref: 'DayOfMonth' })

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const ScheduleRefreshOnEntitySchema = type({
  'DayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe('The day of the week that you want to schedule a refresh on.'),
  ),
  'DayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe('The day of the month that you want to schedule refresh on.'),
  ),
})
  .describe('The refresh on entity for weekly or monthly schedules.')
  .configure({ ref: 'ScheduleRefreshOnEntity' })

export type ScheduleRefreshOnEntity = typeof ScheduleRefreshOnEntitySchema.infer

export const RefreshFrequencySchema = type({
  Interval: type(RefreshIntervalSchema).and(
    type('unknown').describe(
      '<p>The interval between scheduled refreshes. Valid values are as follows:</p> <ul> <li> <p> <code>MINUTE15</code>: The dataset refreshes every 15 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>MINUTE30</code>:The dataset refreshes every 30 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>HOURLY</code>: The dataset refreshes every hour. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>DAILY</code>: The dataset refreshes every day.</p> </li> <li> <p> <code>WEEKLY</code>: The dataset refreshes every week.</p> </li> <li> <p> <code>MONTHLY</code>: The dataset refreshes every month.</p> </li> </ul>',
    ),
  ),
  'RefreshOnDay?': type(ScheduleRefreshOnEntitySchema).and(
    type('unknown').describe(
      'The day of the week that you want to schedule the refresh on. This value is required for weekly and monthly refresh intervals.',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      'The timezone that you want the refresh schedule to use. The timezone ID must match a corresponding ID found on <code>java.util.time.getAvailableIDs()</code>.',
    ),
  ),
  'TimeOfTheDay?': type(StringSchema).and(
    type('unknown').describe(
      'The time of day that you want the datset to refresh. This value is expressed in HH:MM format. This field is not required for schedules that refresh hourly.',
    ),
  ),
})
  .describe('Specifies the interval between each scheduled refresh of a dataset.')
  .configure({ ref: 'RefreshFrequency' })

export type RefreshFrequency = typeof RefreshFrequencySchema.infer

export const IngestionTypeSchema = type("'INCREMENTAL_REFRESH' | 'FULL_REFRESH'")
  .describe(
    'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
  )
  .configure({ ref: 'IngestionType' })

export type IngestionType = typeof IngestionTypeSchema.infer

export const CreateTemplateResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the template.')),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the template, including the version information of the first version.',
    ),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the template.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The template creation status.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateTemplateResponse' })

export type CreateTemplateResponse = typeof CreateTemplateResponseSchema.infer

export const TemplateSourceAnalysisSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe(
      'A structure containing information about the dataset references used as placeholders in the template.',
    ),
  ),
})
  .describe('The source analysis of the template.')
  .configure({ ref: 'TemplateSourceAnalysis' })

export type TemplateSourceAnalysis = typeof TemplateSourceAnalysisSchema.infer

export const TemplateSourceTemplateSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})
  .describe('The source template of the template.')
  .configure({ ref: 'TemplateSourceTemplate' })

export type TemplateSourceTemplate = typeof TemplateSourceTemplateSchema.infer

export const ColumnSchemaSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the column schema.')),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('The data type of the column schema.'),
  ),
  'GeographicRole?': type(StringSchema).and(
    type('unknown').describe('The geographic role of the column schema.'),
  ),
})
  .describe('The column schema.')
  .configure({ ref: 'ColumnSchema' })

export type ColumnSchema = typeof ColumnSchemaSchema.infer

export const ColumnSchemaListSchema = type(type(ColumnSchemaSchema).array())
  .and(type('unknown[] <= 500'))
  .configure({ ref: 'ColumnSchemaList' })

export type ColumnSchemaList = typeof ColumnSchemaListSchema.infer

export const DataSetSchemaSchema = type({
  'ColumnSchemaList?': type(ColumnSchemaListSchema).and(
    type('unknown').describe('A structure containing the list of column schemas.'),
  ),
})
  .describe('Dataset schema.')
  .configure({ ref: 'DataSetSchema' })

export type DataSetSchema = typeof DataSetSchemaSchema.infer

export const ColumnGroupColumnSchemaSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe("The name of the column group's column schema."),
  ),
})
  .describe('A structure describing the name, data type, and geographic role of the columns.')
  .configure({ ref: 'ColumnGroupColumnSchema' })

export type ColumnGroupColumnSchema = typeof ColumnGroupColumnSchemaSchema.infer

export const ColumnGroupColumnSchemaListSchema = type(type(ColumnGroupColumnSchemaSchema).array())
  .and(type('unknown[] <= 500'))
  .configure({ ref: 'ColumnGroupColumnSchemaList' })

export type ColumnGroupColumnSchemaList = typeof ColumnGroupColumnSchemaListSchema.infer

export const ColumnGroupSchemaSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the column group schema.')),
  'ColumnGroupColumnSchemaList?': type(ColumnGroupColumnSchemaListSchema).and(
    type('unknown').describe(
      'A structure containing the list of schemas for column group columns.',
    ),
  ),
})
  .describe('The column group schema.')
  .configure({ ref: 'ColumnGroupSchema' })

export type ColumnGroupSchema = typeof ColumnGroupSchemaSchema.infer

export const ColumnGroupSchemaListSchema = type(type(ColumnGroupSchemaSchema).array())
  .and(type('unknown[] <= 500'))
  .configure({ ref: 'ColumnGroupSchemaList' })

export type ColumnGroupSchemaList = typeof ColumnGroupSchemaListSchema.infer

export const DataSetConfigurationSchema = type({
  'Placeholder?': type(StringSchema).and(type('unknown').describe('Placeholder.')),
  'DataSetSchema?': type(DataSetSchemaSchema).and(type('unknown').describe('Dataset schema.')),
  'ColumnGroupSchemaList?': type(ColumnGroupSchemaListSchema).and(
    type('unknown').describe('A structure containing the list of column group schemas.'),
  ),
})
  .describe('Dataset configuration.')
  .configure({ ref: 'DataSetConfiguration' })

export type DataSetConfiguration = typeof DataSetConfigurationSchema.infer

export const DataSetConfigurationListSchema = type(type(DataSetConfigurationSchema).array())
  .and(type('unknown[] <= 30'))
  .configure({ ref: 'DataSetConfigurationList' })

export type DataSetConfigurationList = typeof DataSetConfigurationListSchema.infer

export const AliasNameSchema = type('string')
  .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AliasName' })

export type AliasName = typeof AliasNameSchema.infer

export const VersionNumberSchema = type('number.integer >= 1').configure({ ref: 'VersionNumber' })

export type VersionNumber = typeof VersionNumberSchema.infer

export const TemplateAliasSchema = type({
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The display name of the template alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template alias.'),
  ),
  'TemplateVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template alias.'),
  ),
})
  .describe('The template alias.')
  .configure({ ref: 'TemplateAlias' })

export type TemplateAlias = typeof TemplateAliasSchema.infer

export const CreateTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(
    type('unknown').describe('Information about the template alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateTemplateAliasResponse' })

export type CreateTemplateAliasResponse = typeof CreateTemplateAliasResponseSchema.infer

export const CreateThemeResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the theme.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the new theme.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the theme.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The theme creation status.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateThemeResponse' })

export type CreateThemeResponse = typeof CreateThemeResponseSchema.infer

export const ColorListSchema = type(type(HexColorSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ColorList' })

export type ColorList = typeof ColorListSchema.infer

export const DataColorPaletteSchema = type({
  'Colors?': type(ColorListSchema).and(
    type('unknown').describe('The hexadecimal codes for the colors.'),
  ),
  'MinMaxGradient?': type(ColorListSchema).and(
    type('unknown').describe(
      'The minimum and maximum hexadecimal codes that describe a color gradient. ',
    ),
  ),
  'EmptyFillColor?': type(HexColorSchema).and(
    type('unknown').describe(
      'The hexadecimal code of a color that applies to charts where a lack of data is highlighted.',
    ),
  ),
})
  .describe(
    'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
  )
  .configure({ ref: 'DataColorPalette' })

export type DataColorPalette = typeof DataColorPaletteSchema.infer

export const UIColorPaletteSchema = type({
  'PrimaryForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color of text and other foreground elements that appear over the primary background regions, such as grid lines, borders, table banding, icons, and so on.',
    ),
  ),
  'PrimaryBackground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The background color that applies to visuals and other high emphasis UI.',
    ),
  ),
  'SecondaryForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any sheet title, sheet control text, or UI that appears over the secondary background.',
    ),
  ),
  'SecondaryBackground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The background color that applies to the sheet background and sheet controls.',
    ),
  ),
  'Accent?': type(HexColorSchema).and(
    type('unknown').describe('This color is that applies to selected states and buttons.'),
  ),
  'AccentForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the accent color.',
    ),
  ),
  'Danger?': type(HexColorSchema).and(
    type('unknown').describe('The color that applies to error messages.'),
  ),
  'DangerForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the error color.',
    ),
  ),
  'Warning?': type(HexColorSchema).and(
    type('unknown').describe('This color that applies to warning and informational messages.'),
  ),
  'WarningForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the warning color.',
    ),
  ),
  'Success?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to success messages, for example the check mark for a successful download.',
    ),
  ),
  'SuccessForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the success color.',
    ),
  ),
  'Dimension?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to the names of fields that are identified as dimensions.',
    ),
  ),
  'DimensionForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the dimension color.',
    ),
  ),
  'Measure?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to the names of fields that are identified as measures.',
    ),
  ),
  'MeasureForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the measure color.',
    ),
  ),
})
  .describe(
    'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
  )
  .configure({ ref: 'UIColorPalette' })

export type UIColorPalette = typeof UIColorPaletteSchema.infer

export const BorderStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe('The option to enable display of borders for visuals.'),
  ),
})
  .describe('The display options for tile borders for visuals.')
  .configure({ ref: 'BorderStyle' })

export type BorderStyle = typeof BorderStyleSchema.infer

export const TileStyleSchema = type({
  'Border?': type(BorderStyleSchema).and(type('unknown').describe('The border around a tile.')),
})
  .describe('Display options related to tiles on a sheet.')
  .configure({ ref: 'TileStyle' })

export type TileStyle = typeof TileStyleSchema.infer

export const GutterStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe(
      'This Boolean value controls whether to display a gutter space between sheet tiles. ',
    ),
  ),
})
  .describe('The display options for gutter spacing between tiles on a sheet.')
  .configure({ ref: 'GutterStyle' })

export type GutterStyle = typeof GutterStyleSchema.infer

export const MarginStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe('This Boolean value controls whether to display sheet margins.'),
  ),
})
  .describe('The display options for margins around the outside edge of sheets.')
  .configure({ ref: 'MarginStyle' })

export type MarginStyle = typeof MarginStyleSchema.infer

export const TileLayoutStyleSchema = type({
  'Gutter?': type(GutterStyleSchema).and(
    type('unknown').describe('The gutter settings that apply between tiles. '),
  ),
  'Margin?': type(MarginStyleSchema).and(
    type('unknown').describe('The margin settings that apply around the outside edge of sheets.'),
  ),
})
  .describe('The display options for the layout of tiles on a sheet.')
  .configure({ ref: 'TileLayoutStyle' })

export type TileLayoutStyle = typeof TileLayoutStyleSchema.infer

export const SheetStyleSchema = type({
  'Tile?': type(TileStyleSchema).and(type('unknown').describe('The display options for tiles.')),
  'TileLayout?': type(TileLayoutStyleSchema).and(
    type('unknown').describe('The layout options for tiles.'),
  ),
})
  .describe('The theme display options for sheets. ')
  .configure({ ref: 'SheetStyle' })

export type SheetStyle = typeof SheetStyleSchema.infer

export const FontSchema = type({
  'FontFamily?': type(StringSchema).and(
    type('unknown').describe('Determines the font family settings.'),
  ),
})
  .describe('Determines the font settings.')
  .configure({ ref: 'Font' })

export type Font = typeof FontSchema.infer

export const FontListSchema = type(type(FontSchema).array())
  .and(type('unknown[] <= 5'))
  .configure({ ref: 'FontList' })

export type FontList = typeof FontListSchema.infer

export const TypographySchema = type({
  'FontFamilies?': type(FontListSchema).and(
    type('unknown').describe('Determines the list of font families.'),
  ),
})
  .describe('Determines the typography options.')
  .configure({ ref: 'Typography' })

export type Typography = typeof TypographySchema.infer

export const ThemeAliasSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme alias.'),
  ),
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The display name of the theme alias.'),
  ),
  'ThemeVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme alias.'),
  ),
})
  .describe('An alias for a theme.')
  .configure({ ref: 'ThemeAlias' })

export type ThemeAlias = typeof ThemeAliasSchema.infer

export const CreateThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'CreateThemeAliasResponse' })

export type CreateThemeAliasResponse = typeof CreateThemeAliasResponseSchema.infer

export const DeleteAccountCustomizationResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteAccountCustomizationResponse' })

export type DeleteAccountCustomizationResponse =
  typeof DeleteAccountCustomizationResponseSchema.infer

export const DeleteAccountSubscriptionResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteAccountSubscriptionResponse' })

export type DeleteAccountSubscriptionResponse = typeof DeleteAccountSubscriptionResponseSchema.infer

export const DeleteAnalysisResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted analysis.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the deleted analysis.'),
  ),
  'DeletionTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the analysis is scheduled to be deleted.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DeleteAnalysisResponse' })

export type DeleteAnalysisResponse = typeof DeleteAnalysisResponseSchema.infer

export const DeleteDashboardResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Secure Socket Layer (SSL) properties that apply for the resource.',
    ),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the dashboard.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DeleteDashboardResponse' })

export type DeleteDashboardResponse = typeof DeleteDashboardResponseSchema.infer

export const DeleteDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteDataSetResponse' })

export type DeleteDataSetResponse = typeof DeleteDataSetResponseSchema.infer

export const DeleteDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteDataSetRefreshPropertiesResponse' })

export type DeleteDataSetRefreshPropertiesResponse =
  typeof DeleteDataSetRefreshPropertiesResponseSchema.infer

export const DeleteDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source that you deleted.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteDataSourceResponse' })

export type DeleteDataSourceResponse = typeof DeleteDataSourceResponseSchema.infer

export const DeleteFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the deleted folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DeleteFolderResponse' })

export type DeleteFolderResponse = typeof DeleteFolderResponseSchema.infer

export const DeleteFolderMembershipResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DeleteFolderMembershipResponse' })

export type DeleteFolderMembershipResponse = typeof DeleteFolderMembershipResponseSchema.infer

export const DeleteGroupResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const DeleteGroupMembershipResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteGroupMembershipResponse' })

export type DeleteGroupMembershipResponse = typeof DeleteGroupMembershipResponseSchema.infer

export const DeleteIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('The name of the assignment. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteIAMPolicyAssignmentResponse' })

export type DeleteIAMPolicyAssignmentResponse = typeof DeleteIAMPolicyAssignmentResponseSchema.infer

export const DeleteNamespaceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteNamespaceResponse' })

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponseSchema.infer

export const DeleteRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
}).configure({ ref: 'DeleteRefreshScheduleResponse' })

export type DeleteRefreshScheduleResponse = typeof DeleteRefreshScheduleResponseSchema.infer

export const DeleteTemplateResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the template.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteTemplateResponse' })

export type DeleteTemplateResponse = typeof DeleteTemplateResponseSchema.infer

export const DeleteTemplateAliasResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the template associated with the deletion.'),
  ),
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The name for the template alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template you want to delete.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DeleteTemplateAliasResponse' })

export type DeleteTemplateAliasResponse = typeof DeleteTemplateAliasResponseSchema.infer

export const DeleteThemeResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the theme.'),
  ),
}).configure({ ref: 'DeleteThemeResponse' })

export type DeleteThemeResponse = typeof DeleteThemeResponseSchema.infer

export const DeleteThemeAliasResponseSchema = type({
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The name for the theme alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme resource using the deleted alias.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the theme associated with the deletion.'),
  ),
}).configure({ ref: 'DeleteThemeAliasResponse' })

export type DeleteThemeAliasResponse = typeof DeleteThemeAliasResponseSchema.infer

export const DeleteUserResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteUserResponse' })

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const DeleteUserByPrincipalIdResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DeleteUserByPrincipalIdResponse' })

export type DeleteUserByPrincipalIdResponse = typeof DeleteUserByPrincipalIdResponseSchema.infer

export const DescribeAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the customization that's associated with this Amazon Web Services account.",
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe("The ID for the Amazon Web Services account that you're describing."),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe("The Amazon QuickSight namespace that you're describing. "),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight customizations that exist in the current Amazon Web Services Region. ',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeAccountCustomizationResponse' })

export type DescribeAccountCustomizationResponse =
  typeof DescribeAccountCustomizationResponseSchema.infer

export const EditionSchema = type("'STANDARD' | 'ENTERPRISE' | 'ENTERPRISE_AND_Q'").configure({
  ref: 'Edition',
})

export type Edition = typeof EditionSchema.infer

export const AccountSettingsSchema = type({
  'AccountName?': type(StringSchema).and(
    type('unknown').describe(
      'The "account name" you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It is unique in all of Amazon Web Services and it appears only when users sign in.',
    ),
  ),
  'Edition?': type(EditionSchema).and(
    type('unknown').describe(
      "The edition of Amazon QuickSight that you're currently subscribed to: Enterprise edition or Standard edition.",
    ),
  ),
  'DefaultNamespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      'The default Amazon QuickSight namespace for your Amazon Web Services account. ',
    ),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The main notification email for your Amazon QuickSight subscription.',
    ),
  ),
  'PublicSharingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account. For more information about turning on public sharing, see <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdatePublicSharingSettings.html">UpdatePublicSharingSettings</a>.',
    ),
  ),
  'TerminationProtectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubsctiption</code> request. A <code>False</code> value will allow the ccount to be deleted. ",
    ),
  ),
})
  .describe('The Amazon QuickSight settings associated with your Amazon Web Services account.')
  .configure({ ref: 'AccountSettings' })

export type AccountSettings = typeof AccountSettingsSchema.infer

export const DescribeAccountSettingsResponseSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight settings for this Amazon Web Services account. This information includes the edition of Amazon Amazon QuickSight that you subscribed to (Standard or Enterprise) and the notification email for the Amazon QuickSight subscription. </p> <p>In the QuickSight console, the Amazon QuickSight subscription is sometimes referred to as a QuickSight "account" even though it\'s technically not an account by itself. Instead, it\'s a subscription to the Amazon QuickSight service for your Amazon Web Services account. The edition that you subscribe to applies to Amazon QuickSight in every Amazon Web Services Region where you use it.</p>',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeAccountSettingsResponse' })

export type DescribeAccountSettingsResponse = typeof DescribeAccountSettingsResponseSchema.infer

export const AccountInfoSchema = type({
  'AccountName?': type(StringSchema).and(
    type('unknown').describe(
      "The account name that you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It's unique over all of Amazon Web Services, and it appears only when users sign in.",
    ),
  ),
  'Edition?': type(EditionSchema).and(
    type('unknown').describe('The edition of your Amazon QuickSight account.'),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The email address that will be used for Amazon QuickSight to send notifications regarding your Amazon Web Services account or Amazon QuickSight subscription.',
    ),
  ),
  'AuthenticationType?': type(StringSchema).and(
    type('unknown').describe('The way that your Amazon QuickSight account is authenticated.'),
  ),
  'AccountSubscriptionStatus?': type(StringSchema).and(
    type('unknown').describe('The status of your account subscription.'),
  ),
})
  .describe(
    "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
  )
  .configure({ ref: 'AccountInfo' })

export type AccountInfo = typeof AccountInfoSchema.infer

export const DescribeAccountSubscriptionResponseSchema = type({
  'AccountInfo?': type(AccountInfoSchema).and(
    type('unknown').describe(
      "<p>A structure that contains the following elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeAccountSubscriptionResponse' })

export type DescribeAccountSubscriptionResponse =
  typeof DescribeAccountSubscriptionResponseSchema.infer

export const AnalysisNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AnalysisName' })

export type AnalysisName = typeof AnalysisNameSchema.infer

export const AnalysisErrorTypeSchema = type(
  "'ACCESS_DENIED' | 'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'PARAMETER_VALUE_INCOMPATIBLE' | 'PARAMETER_TYPE_INVALID' | 'PARAMETER_NOT_FOUND' | 'COLUMN_TYPE_MISMATCH' | 'COLUMN_GEOGRAPHIC_ROLE_MISMATCH' | 'COLUMN_REPLACEMENT_MISSING'",
).configure({ ref: 'AnalysisErrorType' })

export type AnalysisErrorType = typeof AnalysisErrorTypeSchema.infer

export const EntitySchema = type({
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The hierarchical path of the entity within the analysis, template, or dashboard definition tree.',
    ),
  ),
})
  .describe('An object, structure, or sub-structure of an analysis, template, or dashboard.')
  .configure({ ref: 'Entity' })

export type Entity = typeof EntitySchema.infer

export const EntityListSchema = type(type(EntitySchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'EntityList' })

export type EntityList = typeof EntityListSchema.infer

export const AnalysisErrorSchema = type({
  'Type?': type(AnalysisErrorTypeSchema).and(
    type('unknown').describe('The type of the analysis error.'),
  ),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The message associated with the analysis error.'),
  ),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('Lists the violated entities that caused the analysis error'),
  ),
})
  .describe('Analysis error.')
  .configure({ ref: 'AnalysisError' })

export type AnalysisError = typeof AnalysisErrorSchema.infer

export const AnalysisErrorListSchema = type(type(AnalysisErrorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AnalysisErrorList' })

export type AnalysisErrorList = typeof AnalysisErrorListSchema.infer

export const DataSetArnsListSchema = type(type(ArnSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DataSetArnsList' })

export type DataSetArnsList = typeof DataSetArnsListSchema.infer

export const SheetSchema = type({
  'SheetId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier associated with a sheet.'),
  ),
  'Name?': type(SheetNameSchema).and(
    type('unknown').describe(
      "The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
    ),
  ),
})
  .describe(
    'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
  )
  .configure({ ref: 'Sheet' })

export type Sheet = typeof SheetSchema.infer

export const SheetListSchema = type(type(SheetSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'SheetList' })

export type SheetList = typeof SheetListSchema.infer

export const AnalysisSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the analysis.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe('The descriptive name of the analysis.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('Status associated with the analysis.'),
  ),
  'Errors?': type(AnalysisErrorListSchema).and(
    type('unknown').describe('Errors associated with the analysis.'),
  ),
  'DataSetArns?': type(DataSetArnsListSchema).and(
    type('unknown').describe('The ARNs of the datasets of the analysis.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the analysis.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was last updated.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
})
  .describe('Metadata structure for an analysis in Amazon QuickSight')
  .configure({ ref: 'Analysis' })

export type Analysis = typeof AnalysisSchema.infer

export const DescribeAnalysisResponseSchema = type({
  'Analysis?': type(AnalysisSchema).and(
    type('unknown').describe(
      "A metadata structure that contains summary information for the analysis that you're describing.",
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeAnalysisResponse' })

export type DescribeAnalysisResponse = typeof DescribeAnalysisResponseSchema.infer

export const AnalysisDefinitionSchema = type({
  DataSetIdentifierDeclarations: type(DataSetIdentifierDeclarationListSchema).and(
    type('unknown').describe(
      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe(
      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
    ),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the analysis.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
})
  .describe('The definition of an analysis.')
  .configure({ ref: 'AnalysisDefinition' })

export type AnalysisDefinition = typeof AnalysisDefinitionSchema.infer

export const DescribeAnalysisDefinitionResponseSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis described.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe('The descriptive name of the analysis.'),
  ),
  'Errors?': type(AnalysisErrorListSchema).and(
    type('unknown').describe('Errors associated with the analysis.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the analysis.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the analysis.'),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeAnalysisDefinitionResponse' })

export type DescribeAnalysisDefinitionResponse =
  typeof DescribeAnalysisDefinitionResponseSchema.infer

export const ResourcePermissionListSchema = type(type(ResourcePermissionSchema).array())
  .and(type('1 <= unknown[] <= 64'))
  .configure({ ref: 'ResourcePermissionList' })

export type ResourcePermissionList = typeof ResourcePermissionListSchema.infer

export const DescribeAnalysisPermissionsResponseSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe("The ID of the analysis whose permissions you're describing."),
  ),
  'AnalysisArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the analysis whose permissions you're describing.",
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the principals and the resource-level permissions on an analysis.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeAnalysisPermissionsResponse' })

export type DescribeAnalysisPermissionsResponse =
  typeof DescribeAnalysisPermissionsResponseSchema.infer

export const DashboardNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'DashboardName' })

export type DashboardName = typeof DashboardNameSchema.infer

export const DashboardErrorTypeSchema = type(
  "'ACCESS_DENIED' | 'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'PARAMETER_VALUE_INCOMPATIBLE' | 'PARAMETER_TYPE_INVALID' | 'PARAMETER_NOT_FOUND' | 'COLUMN_TYPE_MISMATCH' | 'COLUMN_GEOGRAPHIC_ROLE_MISMATCH' | 'COLUMN_REPLACEMENT_MISSING'",
).configure({ ref: 'DashboardErrorType' })

export type DashboardErrorType = typeof DashboardErrorTypeSchema.infer

export const DashboardErrorSchema = type({
  'Type?': type(DashboardErrorTypeSchema).and(type('unknown').describe('Type.')),
  'Message?': type(NonEmptyStringSchema).and(type('unknown').describe('Message.')),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('Lists the violated entities that caused the dashboard error.'),
  ),
})
  .describe('Dashboard error.')
  .configure({ ref: 'DashboardError' })

export type DashboardError = typeof DashboardErrorSchema.infer

export const DashboardErrorListSchema = type(type(DashboardErrorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DashboardErrorList' })

export type DashboardErrorList = typeof DashboardErrorListSchema.infer

export const VersionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'VersionDescription' })

export type VersionDescription = typeof VersionDescriptionSchema.infer

export const DashboardVersionSchema = type({
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard version was created.'),
  ),
  'Errors?': type(DashboardErrorListSchema).and(
    type('unknown').describe('Errors associated with this dashboard version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('Version number for this version of the dashboard.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(type('unknown').describe('Source entity ARN.')),
  'DataSetArns?': type(DataSetArnsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Numbers (ARNs) for the datasets that are associated with this version of the dashboard.',
    ),
  ),
  'Description?': type(VersionDescriptionSchema).and(type('unknown').describe('Description.')),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme associated with a version of the dashboard.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
})
  .describe('Dashboard version.')
  .configure({ ref: 'DashboardVersion' })

export type DashboardVersion = typeof DashboardVersionSchema.infer

export const DashboardSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('Dashboard ID.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('A display name for the dashboard.'),
  ),
  'Version?': type(DashboardVersionSchema).and(type('unknown').describe('Version.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard was created.'),
  ),
  'LastPublishedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was published.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was updated.'),
  ),
})
  .describe('Dashboard.')
  .configure({ ref: 'Dashboard' })

export type Dashboard = typeof DashboardSchema.infer

export const DescribeDashboardResponseSchema = type({
  'Dashboard?': type(DashboardSchema).and(
    type('unknown').describe('Information about the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of this request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeDashboardResponse' })

export type DescribeDashboardResponse = typeof DescribeDashboardResponseSchema.infer

export const DashboardVersionDefinitionSchema = type({
  DataSetIdentifierDeclarations: type(DataSetIdentifierDeclarationListSchema).and(
    type('unknown').describe(
      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe('An array of sheet definitions for a dashboard.'),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the dashboard.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
})
  .describe('The contents of a dashboard.')
  .configure({ ref: 'DashboardVersionDefinition' })

export type DashboardVersionDefinition = typeof DashboardVersionDefinitionSchema.infer

export const DashboardPublishOptionsSchema = type({
  'AdHocFilteringOption?': type(AdHocFilteringOptionSchema).and(
    type('unknown').describe('Ad hoc (one-time) filtering option.'),
  ),
  'ExportToCSVOption?': type(ExportToCSVOptionSchema).and(
    type('unknown').describe('Export to .csv option.'),
  ),
  'SheetControlsOption?': type(SheetControlsOptionSchema).and(
    type('unknown').describe('Sheet controls option.'),
  ),
  'VisualPublishOptions?': type(DashboardVisualPublishOptionsSchema).and(
    type('unknown').describe(
      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
    ),
  ),
  'SheetLayoutElementMaximizationOption?': type(SheetLayoutElementMaximizationOptionSchema).and(
    type('unknown').describe('The sheet layout maximization options of a dashbaord.'),
  ),
  'VisualMenuOption?': type(VisualMenuOptionSchema).and(
    type('unknown').describe('The menu options of a visual in a dashboard.'),
  ),
  'VisualAxisSortOption?': type(VisualAxisSortOptionSchema).and(
    type('unknown').describe('The axis sort options of a dashboard.'),
  ),
  'ExportWithHiddenFieldsOption?': type(ExportWithHiddenFieldsOptionSchema).and(
    type('unknown').describe('Determines if hidden fields are exported with a dashboard.'),
  ),
  'DataPointDrillUpDownOption?': type(DataPointDrillUpDownOptionSchema).and(
    type('unknown').describe('The drill-down options of data points in a dashboard.'),
  ),
  'DataPointMenuLabelOption?': type(DataPointMenuLabelOptionSchema).and(
    type('unknown').describe('The data point menu label options of a dashboard.'),
  ),
  'DataPointTooltipOption?': type(DataPointTooltipOptionSchema).and(
    type('unknown').describe('The data point tool tip options of a dashboard.'),
  ),
})
  .describe('Dashboard publish options.')
  .configure({ ref: 'DashboardPublishOptions' })

export type DashboardPublishOptions = typeof DashboardPublishOptionsSchema.infer

export const DescribeDashboardDefinitionResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the dashboard described.'),
  ),
  'Errors?': type(DashboardErrorListSchema).and(
    type('unknown').describe('Errors associated with this dashboard version.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the dashboard version.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the dashboard.'),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
}).configure({ ref: 'DescribeDashboardDefinitionResponse' })

export type DescribeDashboardDefinitionResponse =
  typeof DescribeDashboardDefinitionResponseSchema.infer

export const LinkSharingConfigurationSchema = type({
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A structure that contains the permissions of a shareable link.'),
  ),
})
  .describe('A structure that contains the configuration of a shareable link to the dashboard.')
  .configure({ ref: 'LinkSharingConfiguration' })

export type LinkSharingConfiguration = typeof LinkSharingConfigurationSchema.infer

export const DescribeDashboardPermissionsResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A structure that contains the permissions for the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'LinkSharingConfiguration?': type(LinkSharingConfigurationSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration of a shareable link that grants access to the dashboard. Your users can use the link to view and interact with the dashboard, if the dashboard has been shared with them. For more information about sharing dashboards, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sharing-a-dashboard.html">Sharing Dashboards</a>.',
    ),
  ),
}).configure({ ref: 'DescribeDashboardPermissionsResponse' })

export type DescribeDashboardPermissionsResponse =
  typeof DescribeDashboardPermissionsResponseSchema.infer

export const ResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ResourceName' })

export type ResourceName = typeof ResourceNameSchema.infer

export const PhysicalTableMapSchema = type({ '[string]': PhysicalTableSchema }).configure({
  ref: 'PhysicalTableMap',
})

export type PhysicalTableMap = typeof PhysicalTableMapSchema.infer

export const LogicalTableMapSchema = type({ '[string]': LogicalTableSchema }).configure({
  ref: 'LogicalTableMap',
})

export type LogicalTableMap = typeof LogicalTableMapSchema.infer

export const OutputColumnSchema = type({
  'Name?': type(ColumnNameSchema).and(type('unknown').describe('A display name for the dataset.')),
  'Description?': type(ColumnDescriptiveTextSchema).and(
    type('unknown').describe('A description for a column.'),
  ),
  'Type?': type(ColumnDataTypeSchema).and(type('unknown').describe('Type.')),
})
  .describe('Output column.')
  .configure({ ref: 'OutputColumn' })

export type OutputColumn = typeof OutputColumnSchema.infer

export const OutputColumnListSchema = type(OutputColumnSchema)
  .array()
  .configure({ ref: 'OutputColumnList' })

export type OutputColumnList = typeof OutputColumnListSchema.infer

export const DataSetImportModeSchema = type("'SPICE' | 'DIRECT_QUERY'").configure({
  ref: 'DataSetImportMode',
})

export type DataSetImportMode = typeof DataSetImportModeSchema.infer

export const ColumnGroupListSchema = type(type(ColumnGroupSchema).array())
  .and(type('1 <= unknown[] <= 8'))
  .configure({ ref: 'ColumnGroupList' })

export type ColumnGroupList = typeof ColumnGroupListSchema.infer

export const FieldFolderMapSchema = type({ '[string]': FieldFolderSchema }).configure({
  ref: 'FieldFolderMap',
})

export type FieldFolderMap = typeof FieldFolderMapSchema.infer

export const RowLevelPermissionDataSetSchema = type({
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      'The namespace associated with the dataset that contains permissions for RLS.',
    ),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
    ),
  ),
  PermissionPolicy: type(RowLevelPermissionPolicySchema).and(
    type('unknown').describe(
      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
    ),
  ),
  'FormatVersion?': type(RowLevelPermissionFormatVersionSchema).and(
    type('unknown').describe(
      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
    ),
  ),
})
  .describe(
    '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
  )
  .configure({ ref: 'RowLevelPermissionDataSet' })

export type RowLevelPermissionDataSet = typeof RowLevelPermissionDataSetSchema.infer

export const RowLevelPermissionTagConfigurationSchema = type({
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
    ),
  ),
  TagRules: type(RowLevelPermissionTagRuleListSchema).and(
    type('unknown').describe(
      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
    ),
  ),
  'TagRuleConfigurations?': type(RowLevelPermissionTagRuleConfigurationListSchema).and(
    type('unknown').describe(
      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
    ),
  ),
})
  .describe('The configuration of tags on a dataset to set row-level security. ')
  .configure({ ref: 'RowLevelPermissionTagConfiguration' })

export type RowLevelPermissionTagConfiguration =
  typeof RowLevelPermissionTagConfigurationSchema.infer

export const ColumnLevelPermissionRuleListSchema = type(
  type(ColumnLevelPermissionRuleSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ColumnLevelPermissionRuleList' })

export type ColumnLevelPermissionRuleList = typeof ColumnLevelPermissionRuleListSchema.infer

export const DataSetUsageConfigurationSchema = type({
  'DisableUseAsDirectQuerySource?': type(BooleanSchema).and(
    type('unknown').describe(
      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
    ),
  ),
  'DisableUseAsImportedSource?': type(BooleanSchema).and(
    type('unknown').describe(
      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
    ),
  ),
})
  .describe(
    'The usage configuration to apply to child datasets that reference this dataset as a source.',
  )
  .configure({ ref: 'DataSetUsageConfiguration' })

export type DataSetUsageConfiguration = typeof DataSetUsageConfigurationSchema.infer

export const DataSetSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the dataset.')),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the dataset.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dataset was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dataset was updated.'),
  ),
  'PhysicalTableMap?': type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  'OutputColumns?': type(OutputColumnListSchema).and(
    type('unknown').describe(
      'The list of columns after all transforms. These columns are available in templates, analyses, and dashboards.',
    ),
  ),
  'ImportMode?': type(DataSetImportModeSchema).and(
    type('unknown').describe(
      'A value that indicates whether you want to import the data into SPICE.',
    ),
  ),
  'ConsumedSpiceCapacityInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't imported into SPICE.",
    ),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe('The row-level security configuration for the dataset.'),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe('The element you can use to define tags for row-level security.'),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'DataSetUsageConfiguration?': type(DataSetUsageConfigurationSchema).and(
    type('unknown').describe(
      'The usage configuration to apply to child datasets that reference this dataset as a source.',
    ),
  ),
})
  .describe('Dataset.')
  .configure({ ref: 'DataSet' })

export type DataSet = typeof DataSetSchema.infer

export const DescribeDataSetResponseSchema = type({
  'DataSet?': type(DataSetSchema).and(type('unknown').describe('Information on the dataset.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeDataSetResponse' })

export type DescribeDataSetResponse = typeof DescribeDataSetResponseSchema.infer

export const DescribeDataSetPermissionsResponseSchema = type({
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the dataset.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeDataSetPermissionsResponse' })

export type DescribeDataSetPermissionsResponse =
  typeof DescribeDataSetPermissionsResponseSchema.infer

export const PositiveLongSchema = type('number.integer >= 1').configure({ ref: 'PositiveLong' })

export type PositiveLong = typeof PositiveLongSchema.infer

export const LookbackWindowSizeUnitSchema = type("'HOUR' | 'DAY' | 'WEEK'").configure({
  ref: 'LookbackWindowSizeUnit',
})

export type LookbackWindowSizeUnit = typeof LookbackWindowSizeUnitSchema.infer

export const LookbackWindowSchema = type({
  ColumnName: type(StringSchema).and(
    type('unknown').describe('The name of the lookback window column.'),
  ),
  Size: type(PositiveLongSchema).and(type('unknown').describe('The lookback window column size.')),
  SizeUnit: type(LookbackWindowSizeUnitSchema).and(
    type('unknown').describe(
      'The size unit that is used for the lookback window column. Valid values for this structure are <code>HOUR</code>, <code>DAY</code>, and <code>WEEK</code>.',
    ),
  ),
})
  .describe('The lookback window setup of an incremental refresh configuration.')
  .configure({ ref: 'LookbackWindow' })

export type LookbackWindow = typeof LookbackWindowSchema.infer

export const IncrementalRefreshSchema = type({
  LookbackWindow: type(LookbackWindowSchema).and(
    type('unknown').describe('The lookback window setup for an incremental refresh configuration.'),
  ),
})
  .describe('The incremental refresh configuration for a dataset.')
  .configure({ ref: 'IncrementalRefresh' })

export type IncrementalRefresh = typeof IncrementalRefreshSchema.infer

export const RefreshConfigurationSchema = type({
  IncrementalRefresh: type(IncrementalRefreshSchema).and(
    type('unknown').describe('The incremental refresh for the dataset.'),
  ),
})
  .describe('The refresh configuration of a dataset.')
  .configure({ ref: 'RefreshConfiguration' })

export type RefreshConfiguration = typeof RefreshConfigurationSchema.infer

export const DataSetRefreshPropertiesSchema = type({
  RefreshConfiguration: type(RefreshConfigurationSchema).and(
    type('unknown').describe('The refresh configuration for a dataset.'),
  ),
})
  .describe('The refresh properties of a dataset.')
  .configure({ ref: 'DataSetRefreshProperties' })

export type DataSetRefreshProperties = typeof DataSetRefreshPropertiesSchema.infer

export const DescribeDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'DataSetRefreshProperties?': type(DataSetRefreshPropertiesSchema).and(
    type('unknown').describe('The dataset refresh properties.'),
  ),
}).configure({ ref: 'DescribeDataSetRefreshPropertiesResponse' })

export type DescribeDataSetRefreshPropertiesResponse =
  typeof DescribeDataSetRefreshPropertiesResponseSchema.infer

export const DataSourceTypeSchema = type
  .enumerated(
    'ADOBE_ANALYTICS',
    'AMAZON_ELASTICSEARCH',
    'ATHENA',
    'AURORA',
    'AURORA_POSTGRESQL',
    'AWS_IOT_ANALYTICS',
    'GITHUB',
    'JIRA',
    'MARIADB',
    'MYSQL',
    'ORACLE',
    'POSTGRESQL',
    'PRESTO',
    'REDSHIFT',
    'S3',
    'SALESFORCE',
    'SERVICENOW',
    'SNOWFLAKE',
    'SPARK',
    'SQLSERVER',
    'TERADATA',
    'TWITTER',
    'TIMESTREAM',
    'AMAZON_OPENSEARCH',
    'EXASOL',
    'DATABRICKS',
  )
  .configure({ ref: 'DataSourceType' })

export type DataSourceType = typeof DataSourceTypeSchema.infer

export const VpcConnectionPropertiesSchema = type({
  VpcConnectionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the VPC connection.'),
  ),
})
  .describe('VPC connection properties.')
  .configure({ ref: 'VpcConnectionProperties' })

export type VpcConnectionProperties = typeof VpcConnectionPropertiesSchema.infer

export const SslPropertiesSchema = type({
  'DisableSsl?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean option to control whether SSL should be disabled.'),
  ),
})
  .describe(
    'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
  )
  .configure({ ref: 'SslProperties' })

export type SslProperties = typeof SslPropertiesSchema.infer

export const DataSourceErrorInfoTypeSchema = type(
  "'ACCESS_DENIED' | 'COPY_SOURCE_NOT_FOUND' | 'TIMEOUT' | 'ENGINE_VERSION_NOT_SUPPORTED' | 'UNKNOWN_HOST' | 'GENERIC_SQL_FAILURE' | 'CONFLICT' | 'UNKNOWN'",
).configure({ ref: 'DataSourceErrorInfoType' })

export type DataSourceErrorInfoType = typeof DataSourceErrorInfoTypeSchema.infer

export const DataSourceErrorInfoSchema = type({
  'Type?': type(DataSourceErrorInfoTypeSchema).and(type('unknown').describe('Error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('Error message.')),
})
  .describe('Error information for the data source creation or update.')
  .configure({ ref: 'DataSourceErrorInfo' })

export type DataSourceErrorInfo = typeof DataSourceErrorInfoSchema.infer

export const DataSourceSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  'Type?': type(DataSourceTypeSchema).and(
    type('unknown').describe(
      'The type of the data source. This type indicates which database engine the data source connects to.',
    ),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this data source was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this data source was updated.'),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
    ),
  ),
  'AlternateDataSourceParameters?': type(DataSourceParametersListSchema).and(
    type('unknown').describe(
      "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the <code>AlternateDataSourceParameters</code> list is null, the <code>Credentials</code> originally used with this <code>DataSourceParameters</code> are automatically allowed.",
    ),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'The VPC connection information. You need to use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
  'ErrorInfo?': type(DataSourceErrorInfoSchema).and(
    type('unknown').describe(
      'Error information from the last update or the creation of the data source.',
    ),
  ),
  'SecretArn?': type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
    ),
  ),
})
  .describe('The structure of a data source.')
  .configure({ ref: 'DataSource' })

export type DataSource = typeof DataSourceSchema.infer

export const DescribeDataSourceResponseSchema = type({
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The information on the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeDataSourceResponse' })

export type DescribeDataSourceResponse = typeof DescribeDataSourceResponseSchema.infer

export const DescribeDataSourcePermissionsResponseSchema = type({
  'DataSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeDataSourcePermissionsResponse' })

export type DescribeDataSourcePermissionsResponse =
  typeof DescribeDataSourcePermissionsResponseSchema.infer

export const FolderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'FolderName' })

export type FolderName = typeof FolderNameSchema.infer

export const FolderTypeSchema = type("'SHARED'").configure({ ref: 'FolderType' })

export type FolderType = typeof FolderTypeSchema.infer

export const PathSchema = type(type(ArnSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'Path' })

export type Path = typeof PathSchema.infer

export const FolderSchema = type({
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the folder.'),
  ),
  'Name?': type(FolderNameSchema).and(type('unknown').describe('A display name for the folder.')),
  'FolderType?': type(FolderTypeSchema).and(type('unknown').describe('The type of folder it is.')),
  'FolderPath?': type(PathSchema).and(
    type('unknown').describe('An array of ancestor ARN strings for the folder.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was last updated.'),
  ),
})
  .describe('A folder in Amazon QuickSight.')
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const DescribeFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Folder?': type(FolderSchema).and(type('unknown').describe('Information about the folder.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeFolderResponse' })

export type DescribeFolderResponse = typeof DescribeFolderResponseSchema.infer

export const DescribeFolderPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions on the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeFolderPermissionsResponse' })

export type DescribeFolderPermissionsResponse = typeof DescribeFolderPermissionsResponseSchema.infer

export const DescribeFolderResolvedPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions for the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeFolderResolvedPermissionsResponse' })

export type DescribeFolderResolvedPermissionsResponse =
  typeof DescribeFolderResolvedPermissionsResponseSchema.infer

export const DescribeGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeGroupResponse' })

export type DescribeGroupResponse = typeof DescribeGroupResponseSchema.infer

export const DescribeGroupMembershipResponseSchema = type({
  'GroupMember?': GroupMemberSchema,
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeGroupMembershipResponse' })

export type DescribeGroupMembershipResponse = typeof DescribeGroupMembershipResponseSchema.infer

export const IAMPolicyAssignmentSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('Assignment ID.')),
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('Assignment name.'),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the IAM policy.'),
  ),
  'Identities?': type(IdentityMapSchema).and(type('unknown').describe('Identities.')),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('Assignment status.'),
  ),
})
  .describe('An Identity and Access Management (IAM) policy assignment.')
  .configure({ ref: 'IAMPolicyAssignment' })

export type IAMPolicyAssignment = typeof IAMPolicyAssignmentSchema.infer

export const DescribeIAMPolicyAssignmentResponseSchema = type({
  'IAMPolicyAssignment?': type(IAMPolicyAssignmentSchema).and(
    type('unknown').describe('Information describing the IAM policy assignment.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeIAMPolicyAssignmentResponse' })

export type DescribeIAMPolicyAssignmentResponse =
  typeof DescribeIAMPolicyAssignmentResponseSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidNextTokenException',
})

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const IngestionErrorTypeSchema = type
  .enumerated(
    'FAILURE_TO_ASSUME_ROLE',
    'INGESTION_SUPERSEDED',
    'INGESTION_CANCELED',
    'DATA_SET_DELETED',
    'DATA_SET_NOT_SPICE',
    'S3_UPLOADED_FILE_DELETED',
    'S3_MANIFEST_ERROR',
    'DATA_TOLERANCE_EXCEPTION',
    'SPICE_TABLE_NOT_FOUND',
    'DATA_SET_SIZE_LIMIT_EXCEEDED',
    'ROW_SIZE_LIMIT_EXCEEDED',
    'ACCOUNT_CAPACITY_LIMIT_EXCEEDED',
    'CUSTOMER_ERROR',
    'DATA_SOURCE_NOT_FOUND',
    'IAM_ROLE_NOT_AVAILABLE',
    'CONNECTION_FAILURE',
    'SQL_TABLE_NOT_FOUND',
    'PERMISSION_DENIED',
    'SSL_CERTIFICATE_VALIDATION_FAILURE',
    'OAUTH_TOKEN_FAILURE',
    'SOURCE_API_LIMIT_EXCEEDED_FAILURE',
    'PASSWORD_AUTHENTICATION_FAILURE',
    'SQL_SCHEMA_MISMATCH_ERROR',
    'INVALID_DATE_FORMAT',
    'INVALID_DATAPREP_SYNTAX',
    'SOURCE_RESOURCE_LIMIT_EXCEEDED',
    'SQL_INVALID_PARAMETER_VALUE',
    'QUERY_TIMEOUT',
    'SQL_NUMERIC_OVERFLOW',
    'UNRESOLVABLE_HOST',
    'UNROUTABLE_HOST',
    'SQL_EXCEPTION',
    'S3_FILE_INACCESSIBLE',
    'IOT_FILE_NOT_FOUND',
    'IOT_DATA_SET_FILE_EMPTY',
    'INVALID_DATA_SOURCE_CONFIG',
    'DATA_SOURCE_AUTH_FAILED',
    'DATA_SOURCE_CONNECTION_FAILED',
    'FAILURE_TO_PROCESS_JSON_FILE',
    'INTERNAL_SERVICE_ERROR',
    'REFRESH_SUPPRESSED_BY_EDIT',
    'PERMISSION_NOT_FOUND',
    'ELASTICSEARCH_CURSOR_NOT_ENABLED',
    'CURSOR_NOT_ENABLED',
    'DUPLICATE_COLUMN_NAMES_FOUND',
  )
  .configure({ ref: 'IngestionErrorType' })

export type IngestionErrorType = typeof IngestionErrorTypeSchema.infer

export const ErrorInfoSchema = type({
  'Type?': type(IngestionErrorTypeSchema).and(type('unknown').describe('Error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('Error message.')),
})
  .describe('Error information for the SPICE ingestion of a dataset.')
  .configure({ ref: 'ErrorInfo' })

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const RowInfoSchema = type({
  'RowsIngested?': type(LongSchema).and(
    type('unknown').describe('The number of rows that were ingested.'),
  ),
  'RowsDropped?': type(LongSchema).and(
    type('unknown').describe('The number of rows that were not ingested.'),
  ),
  'TotalRowsInDataset?': type(LongSchema).and(
    type('unknown').describe('The total number of rows in the dataset.'),
  ),
})
  .describe('Information about rows for a data set SPICE ingestion.')
  .configure({ ref: 'RowInfo' })

export type RowInfo = typeof RowInfoSchema.infer

export const QueueInfoSchema = type({
  WaitingOnIngestion: type(StringSchema).and(
    type('unknown').describe('The ID of the queued ingestion.'),
  ),
  QueuedIngestion: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the ongoing ingestion. The queued ingestion is waiting for the ongoing ingestion to complete.',
    ),
  ),
})
  .describe('Information about a queued dataset SPICE ingestion.')
  .configure({ ref: 'QueueInfo' })

export type QueueInfo = typeof QueueInfoSchema.infer

export const IngestionRequestSourceSchema = type("'MANUAL' | 'SCHEDULED'").configure({
  ref: 'IngestionRequestSource',
})

export type IngestionRequestSource = typeof IngestionRequestSourceSchema.infer

export const IngestionRequestTypeSchema = type(
  "'INITIAL_INGESTION' | 'EDIT' | 'INCREMENTAL_REFRESH' | 'FULL_REFRESH'",
)
  .describe(
    'This defines the type of ingestion request. This is returned as part of create ingestion response.',
  )
  .configure({ ref: 'IngestionRequestType' })

export type IngestionRequestType = typeof IngestionRequestTypeSchema.infer

export const IngestionSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('Ingestion ID.')),
  IngestionStatus: type(IngestionStatusSchema).and(type('unknown').describe('Ingestion status.')),
  'ErrorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe('Error information for this ingestion.'),
  ),
  'RowInfo?': RowInfoSchema,
  'QueueInfo?': QueueInfoSchema,
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The time that this ingestion started.'),
  ),
  'IngestionTimeInSeconds?': type(LongSchema).and(
    type('unknown').describe('The time that this ingestion took, measured in seconds.'),
  ),
  'IngestionSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the data ingested, in bytes.'),
  ),
  'RequestSource?': type(IngestionRequestSourceSchema).and(
    type('unknown').describe('Event source for this ingestion.'),
  ),
  'RequestType?': type(IngestionRequestTypeSchema).and(
    type('unknown').describe('Type of this ingestion.'),
  ),
})
  .describe('Information about the SPICE ingestion for a dataset.')
  .configure({ ref: 'Ingestion' })

export type Ingestion = typeof IngestionSchema.infer

export const DescribeIngestionResponseSchema = type({
  'Ingestion?': type(IngestionSchema).and(
    type('unknown').describe('Information about the ingestion.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeIngestionResponse' })

export type DescribeIngestionResponse = typeof DescribeIngestionResponseSchema.infer

export const IpRestrictionRuleDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'IpRestrictionRuleDescription' })

export type IpRestrictionRuleDescription = typeof IpRestrictionRuleDescriptionSchema.infer

export const IpRestrictionRuleMapSchema = type({
  '[string]': IpRestrictionRuleDescriptionSchema,
}).configure({ ref: 'IpRestrictionRuleMap' })

export type IpRestrictionRuleMap = typeof IpRestrictionRuleMapSchema.infer

export const NullableBooleanSchema = type('boolean').configure({ ref: 'NullableBoolean' })

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const DescribeIpRestrictionResponseSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that contains the IP rules.',
    ),
  ),
  'IpRestrictionRuleMap?': type(IpRestrictionRuleMapSchema).and(
    type('unknown').describe('A map that describes the IP rules with CIDR range and description.'),
  ),
  'Enabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('A value that specifies whether IP rules are turned on.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request. '),
  ),
}).configure({ ref: 'DescribeIpRestrictionResponse' })

export type DescribeIpRestrictionResponse = typeof DescribeIpRestrictionResponseSchema.infer

export const NamespaceErrorTypeSchema = type(
  "'PERMISSION_DENIED' | 'INTERNAL_SERVICE_ERROR'",
).configure({ ref: 'NamespaceErrorType' })

export type NamespaceErrorType = typeof NamespaceErrorTypeSchema.infer

export const NamespaceErrorSchema = type({
  'Type?': type(NamespaceErrorTypeSchema).and(type('unknown').describe('The error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('The message for the error.')),
})
  .describe('Errors that occur during namespace creation.')
  .configure({ ref: 'NamespaceError' })

export type NamespaceError = typeof NamespaceErrorSchema.infer

export const NamespaceInfoV2Schema = type({
  'Name?': type(NamespaceSchema).and(type('unknown').describe('The name of the error.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The namespace ARN.')),
  'CapacityRegion?': type(StringSchema).and(
    type('unknown').describe('The namespace Amazon Web Services Region.'),
  ),
  'CreationStatus?': type(NamespaceStatusSchema).and(
    type('unknown').describe(
      'The creation status of a namespace that is not yet completely created.',
    ),
  ),
  'IdentityStore?': type(IdentityStoreSchema).and(
    type('unknown').describe('The identity store used for the namespace.'),
  ),
  'NamespaceError?': type(NamespaceErrorSchema).and(
    type('unknown').describe('An error that occurred when the namespace was created.'),
  ),
})
  .describe('The error type.')
  .configure({ ref: 'NamespaceInfoV2' })

export type NamespaceInfoV2 = typeof NamespaceInfoV2Schema.infer

export const DescribeNamespaceResponseSchema = type({
  'Namespace?': type(NamespaceInfoV2Schema).and(
    type('unknown').describe(
      "The information about the namespace that you're describing. The response includes the namespace ARN, name, Amazon Web Services Region, creation status, and identity store. <code>DescribeNamespace</code> also works for namespaces that are in the process of being created. For incomplete namespaces, this API operation lists the namespace error types and messages associated with the creation process.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeNamespaceResponse' })

export type DescribeNamespaceResponse = typeof DescribeNamespaceResponseSchema.infer

export const RefreshScheduleSchema = type({
  ScheduleId: type(StringSchema).and(
    type('unknown').describe('An identifier for the refresh schedule.'),
  ),
  ScheduleFrequency: type(RefreshFrequencySchema).and(
    type('unknown').describe('The frequency for the refresh schedule.'),
  ),
  'StartAfterDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
    ),
  ),
  RefreshType: type(IngestionTypeSchema).and(
    type('unknown').describe(
      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
})
  .describe('The refresh schedule of a dataset.')
  .configure({ ref: 'RefreshSchedule' })

export type RefreshSchedule = typeof RefreshScheduleSchema.infer

export const DescribeRefreshScheduleResponseSchema = type({
  'RefreshSchedule?': type(RefreshScheduleSchema).and(
    type('unknown').describe('The refresh schedule.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
}).configure({ ref: 'DescribeRefreshScheduleResponse' })

export type DescribeRefreshScheduleResponse = typeof DescribeRefreshScheduleResponseSchema.infer

export const TemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'TemplateName' })

export type TemplateName = typeof TemplateNameSchema.infer

export const TemplateErrorTypeSchema = type(
  "'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'ACCESS_DENIED'",
).configure({ ref: 'TemplateErrorType' })

export type TemplateErrorType = typeof TemplateErrorTypeSchema.infer

export const TemplateErrorSchema = type({
  'Type?': type(TemplateErrorTypeSchema).and(type('unknown').describe('Type of error.')),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Description of the error type.'),
  ),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('An error path that shows which entities caused the template error.'),
  ),
})
  .describe('List of errors that occurred when the template version creation failed.')
  .configure({ ref: 'TemplateError' })

export type TemplateError = typeof TemplateErrorSchema.infer

export const TemplateErrorListSchema = type(type(TemplateErrorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TemplateErrorList' })

export type TemplateErrorList = typeof TemplateErrorListSchema.infer

export const TemplateVersionSchema = type({
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this template version was created.'),
  ),
  'Errors?': type(TemplateErrorListSchema).and(
    type('unknown').describe('Errors associated with this template version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template version.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>The status that is associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'DataSetConfigurations?': type(DataSetConfigurationListSchema).and(
    type('unknown').describe(
      'Schema of the dataset identified by the placeholder. Any dashboard created from this template should be bound to new datasets matching the same schema described through this API operation.',
    ),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the template.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an analysis or template that was used to create this template.',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme associated with this version of the template.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
})
  .describe('A version of a template.')
  .configure({ ref: 'TemplateVersion' })

export type TemplateVersion = typeof TemplateVersionSchema.infer

export const TemplateSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('The display name of the template.'),
  ),
  'Version?': type(TemplateVersionSchema).and(
    type('unknown').describe('A structure describing the versions of the template.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the template. This is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('Time when this was last updated.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('Time when this was created.'),
  ),
})
  .describe(
    '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
  )
  .configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const DescribeTemplateResponseSchema = type({
  'Template?': type(TemplateSchema).and(
    type('unknown').describe('The template structure for the object you want to describe.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeTemplateResponse' })

export type DescribeTemplateResponse = typeof DescribeTemplateResponseSchema.infer

export const DescribeTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(
    type('unknown').describe('Information about the template alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeTemplateAliasResponse' })

export type DescribeTemplateAliasResponse = typeof DescribeTemplateAliasResponseSchema.infer

export const TemplateVersionDefinitionSchema = type({
  DataSetConfigurations: type(DataSetConfigurationListSchema).and(
    type('unknown').describe(
      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe('An array of sheet definitions for a template.'),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the template.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
})
  .describe('The detailed definition of a template.')
  .configure({ ref: 'TemplateVersionDefinition' })

export type TemplateVersionDefinition = typeof TemplateVersionDefinitionSchema.infer

export const DescribeTemplateDefinitionResponseSchema = type({
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('The descriptive name of the template.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the template described.'),
  ),
  'Errors?': type(TemplateErrorListSchema).and(
    type('unknown').describe('Errors associated with the template version.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the template.'),
  ),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of the template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeTemplateDefinitionResponse' })

export type DescribeTemplateDefinitionResponse =
  typeof DescribeTemplateDefinitionResponseSchema.infer

export const DescribeTemplatePermissionsResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'TemplateArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeTemplatePermissionsResponse' })

export type DescribeTemplatePermissionsResponse =
  typeof DescribeTemplatePermissionsResponseSchema.infer

export const ThemeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ThemeName' })

export type ThemeName = typeof ThemeNameSchema.infer

export const ThemeConfigurationSchema = type({
  'DataColorPalette?': type(DataColorPaletteSchema).and(
    type('unknown').describe('Color properties that apply to chart data colors.'),
  ),
  'UIColorPalette?': type(UIColorPaletteSchema).and(
    type('unknown').describe(
      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
    ),
  ),
  'Sheet?': type(SheetStyleSchema).and(
    type('unknown').describe('Display options related to sheets.'),
  ),
  'Typography?': TypographySchema,
})
  .describe(
    'The theme configuration. This configuration contains all of the display properties for a theme.',
  )
  .configure({ ref: 'ThemeConfiguration' })

export type ThemeConfiguration = typeof ThemeConfigurationSchema.infer

export const ThemeErrorTypeSchema = type("'INTERNAL_FAILURE'").configure({ ref: 'ThemeErrorType' })

export type ThemeErrorType = typeof ThemeErrorTypeSchema.infer

export const ThemeErrorSchema = type({
  'Type?': type(ThemeErrorTypeSchema).and(type('unknown').describe('The type of error.')),
  'Message?': type(NonEmptyStringSchema).and(type('unknown').describe('The error message.')),
})
  .describe('Theme error.')
  .configure({ ref: 'ThemeError' })

export type ThemeError = typeof ThemeErrorSchema.infer

export const ThemeErrorListSchema = type(type(ThemeErrorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ThemeErrorList' })

export type ThemeErrorList = typeof ThemeErrorListSchema.infer

export const ThemeVersionSchema = type({
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the theme.'),
  ),
  'BaseThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme version was created.'),
  ),
  'Configuration?': type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains all the theme display properties.',
    ),
  ),
  'Errors?': type(ThemeErrorListSchema).and(
    type('unknown').describe('Errors associated with the theme.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the theme version.'),
  ),
})
  .describe('A version of a theme.')
  .configure({ ref: 'ThemeVersion' })

export type ThemeVersion = typeof ThemeVersionSchema.infer

export const ThemeTypeSchema = type("'QUICKSIGHT' | 'CUSTOM' | 'ALL'").configure({
  ref: 'ThemeType',
})

export type ThemeType = typeof ThemeTypeSchema.infer

export const ThemeSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Name?': type(ThemeNameSchema).and(
    type('unknown').describe('The name that the user gives to the theme.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The identifier that the user gives to the theme.'),
  ),
  'Version?': ThemeVersionSchema,
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the theme was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the theme was last updated.'),
  ),
  'Type?': type(ThemeTypeSchema).and(
    type('unknown').describe(
      'The type of theme, based on how it was created. Valid values include: <code>QUICKSIGHT</code> and <code>CUSTOM</code>.',
    ),
  ),
})
  .describe('Summary information about a theme.')
  .configure({ ref: 'Theme' })

export type Theme = typeof ThemeSchema.infer

export const DescribeThemeResponseSchema = type({
  'Theme?': type(ThemeSchema).and(
    type('unknown').describe('The information about the theme that you are describing.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeThemeResponse' })

export type DescribeThemeResponse = typeof DescribeThemeResponseSchema.infer

export const DescribeThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'DescribeThemeAliasResponse' })

export type DescribeThemeAliasResponse = typeof DescribeThemeAliasResponseSchema.infer

export const DescribeThemePermissionsResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions set on the theme. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeThemePermissionsResponse' })

export type DescribeThemePermissionsResponse = typeof DescribeThemePermissionsResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'UserName' })

export type UserName = typeof UserNameSchema.infer

export const UserRoleSchema = type(
  "'ADMIN' | 'AUTHOR' | 'READER' | 'RESTRICTED_AUTHOR' | 'RESTRICTED_READER'",
).configure({ ref: 'UserRole' })

export type UserRole = typeof UserRoleSchema.infer

export const IdentityTypeSchema = type("'IAM' | 'QUICKSIGHT'").configure({ ref: 'IdentityType' })

export type IdentityType = typeof IdentityTypeSchema.infer

export const RoleNameSchema = type('string')
  .and(/^[a-zA-Z0-9+=,.@_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RoleName' })

export type RoleName = typeof RoleNameSchema.infer

export const UserSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the user.'),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      "The user's user name. This value is required if you are registering a user that will be managed in Amazon QuickSight. In the output, the value for <code>UserName</code> is <code>N/A</code> when the value for <code>IdentityType</code> is <code>IAM</code> and the corresponding IAM user is deleted.",
    ),
  ),
  'Email?': type(StringSchema).and(type('unknown').describe("The user's email address.")),
  'Role?': type(UserRoleSchema).and(
    type('unknown').describe(
      "<p>The Amazon QuickSight role for the user. The user role can be one of the following:.</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
    ),
  ),
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe('The type of identity authentication used by the user.'),
  ),
  'Active?': type(BooleanSchema).and(
    type('unknown').describe(
      "The active status of user. When you create an Amazon QuickSight user that's not an IAM user or an Active Directory user, that user is inactive until they sign in and provide a password.",
    ),
  ),
  'PrincipalId?': type(StringSchema).and(type('unknown').describe('The principal ID of the user.')),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe('The custom permissions profile associated with this user.'),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let the user federate into Amazon QuickSight with an associated IAM role. The type can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider.</p> </li> </ul>',
    ),
  ),
  'ExternalLoginFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of the external login provider.'),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for the user in the external login provider.'),
  ),
})
  .describe('A registered user of Amazon QuickSight. ')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const DescribeUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user name.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'DescribeUserResponse' })

export type DescribeUserResponse = typeof DescribeUserResponseSchema.infer

export const EmbeddingUrlSchema = type('string').configure({ ref: 'EmbeddingUrl' })

export type EmbeddingUrl = typeof EmbeddingUrlSchema.infer

export const GenerateEmbedUrlForAnonymousUserResponseSchema = type({
  EmbedUrl: type(EmbeddingUrlSchema).and(
    type('unknown').describe('The embed URL for the dashboard.'),
  ),
  Status: type(StatusCodeSchema).and(type('unknown').describe('The HTTP status of the request.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  AnonymousUserArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) to use for the anonymous Amazon QuickSight user.',
    ),
  ),
}).configure({ ref: 'GenerateEmbedUrlForAnonymousUserResponse' })

export type GenerateEmbedUrlForAnonymousUserResponse =
  typeof GenerateEmbedUrlForAnonymousUserResponseSchema.infer

export const SessionTagSchema = type({
  Key: type(SessionTagKeySchema).and(type('unknown').describe('The key for the tag.')),
  Value: type(SessionTagValueSchema).and(
    type('unknown').describe('The value that you want to assign the tag.'),
  ),
})
  .describe('The key-value pair used for the row-level security tags feature.')
  .configure({ ref: 'SessionTag' })

export type SessionTag = typeof SessionTagSchema.infer

export const AnonymousUserDashboardEmbeddingConfigurationSchema = type({
  InitialDashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard.</p> <p>The Amazon Resource Name (ARN) of this dashboard must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
})
  .describe('Information about the dashboard that you want to embed.')
  .configure({ ref: 'AnonymousUserDashboardEmbeddingConfiguration' })

export type AnonymousUserDashboardEmbeddingConfiguration =
  typeof AnonymousUserDashboardEmbeddingConfigurationSchema.infer

export const DashboardVisualIdSchema = type({
  DashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the dashboard that has the visual that you want to embed. The <code>DashboardId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.",
    ),
  ),
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the sheet that the has visual that you want to embed. The <code>SheetId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
    ),
  ),
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the visual that you want to embed. The <code>VisualID</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
    ),
  ),
})
  .describe(
    "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
  )
  .configure({ ref: 'DashboardVisualId' })

export type DashboardVisualId = typeof DashboardVisualIdSchema.infer

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = type({
  InitialDashboardVisualId: type(DashboardVisualIdSchema).and(
    type('unknown').describe(
      '<p>The visual ID for the visual that you want the user to see. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
})
  .describe(
    'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  )
  .configure({ ref: 'AnonymousUserDashboardVisualEmbeddingConfiguration' })

export type AnonymousUserDashboardVisualEmbeddingConfiguration =
  typeof AnonymousUserDashboardVisualEmbeddingConfigurationSchema.infer

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = type({
  InitialTopicId: type(RestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The QuickSight Q topic ID of the topic that you want the anonymous user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders the Q search bar with this topic pre-selected.</p> <p>The Amazon Resource Name (ARN) of this Q topic must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
})
  .describe('The settings that you want to use with the Q search bar.')
  .configure({ ref: 'AnonymousUserQSearchBarEmbeddingConfiguration' })

export type AnonymousUserQSearchBarEmbeddingConfiguration =
  typeof AnonymousUserQSearchBarEmbeddingConfigurationSchema.infer

export const SessionLifetimeInMinutesInvalidExceptionSchema = type('unknown').configure({
  ref: 'SessionLifetimeInMinutesInvalidException',
})

export type SessionLifetimeInMinutesInvalidException =
  typeof SessionLifetimeInMinutesInvalidExceptionSchema.infer

export const UnsupportedPricingPlanExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedPricingPlanException',
})

export type UnsupportedPricingPlanException = typeof UnsupportedPricingPlanExceptionSchema.infer

export const GenerateEmbedUrlForRegisteredUserResponseSchema = type({
  EmbedUrl: type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'The embed URL for the Amazon QuickSight dashboard, visual, Q search bar, or console.',
    ),
  ),
  Status: type(StatusCodeSchema).and(type('unknown').describe('The HTTP status of the request.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'GenerateEmbedUrlForRegisteredUserResponse' })

export type GenerateEmbedUrlForRegisteredUserResponse =
  typeof GenerateEmbedUrlForRegisteredUserResponseSchema.infer

export const StatePersistenceConfigurationsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "Determines if a Amazon QuickSight dashboard's state persistence settings are turned on or off.",
    ),
  ),
})
  .describe('The state perssitence configuration of an embedded dashboard.')
  .configure({ ref: 'StatePersistenceConfigurations' })

export type StatePersistenceConfigurations = typeof StatePersistenceConfigurationsSchema.infer

export const RegisteredUserDashboardFeatureConfigurationsSchema = type({
  'StatePersistence?': type(StatePersistenceConfigurationsSchema).and(
    type('unknown').describe('The state persistence settings of an embedded dashboard.'),
  ),
})
  .describe('The feature configuration for an embedded dashboard.')
  .configure({ ref: 'RegisteredUserDashboardFeatureConfigurations' })

export type RegisteredUserDashboardFeatureConfigurations =
  typeof RegisteredUserDashboardFeatureConfigurationsSchema.infer

export const RegisteredUserDashboardEmbeddingConfigurationSchema = type({
  InitialDashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard if the user has permissions to view it.</p> <p>If the user does not have permission to view this dashboard, they see a permissions error message.</p>',
    ),
  ),
  'FeatureConfigurations?': type(RegisteredUserDashboardFeatureConfigurationsSchema).and(
    type('unknown').describe(
      'The feature configurations of an embbedded Amazon QuickSight dashboard.',
    ),
  ),
})
  .describe('Information about the dashboard you want to embed.')
  .configure({ ref: 'RegisteredUserDashboardEmbeddingConfiguration' })

export type RegisteredUserDashboardEmbeddingConfiguration =
  typeof RegisteredUserDashboardEmbeddingConfigurationSchema.infer

export const EntryPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'EntryPath' })

export type EntryPath = typeof EntryPathSchema.infer

export const RegisteredUserConsoleFeatureConfigurationsSchema = type({
  'StatePersistence?': type(StatePersistenceConfigurationsSchema).and(
    type('unknown').describe(
      'The state persistence configurations of an embedded Amazon QuickSight console.',
    ),
  ),
})
  .describe('The feature configurations of an embedded Amazon QuickSight console.')
  .configure({ ref: 'RegisteredUserConsoleFeatureConfigurations' })

export type RegisteredUserConsoleFeatureConfigurations =
  typeof RegisteredUserConsoleFeatureConfigurationsSchema.infer

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = type({
  'InitialPath?': type(EntryPathSchema).and(
    type('unknown').describe(
      '<p>The initial URL path for the Amazon QuickSight console. <code>InitialPath</code> is required.</p> <p>The entry point URL is constrained to the following paths:</p> <ul> <li> <p> <code>/start</code> </p> </li> <li> <p> <code>/start/analyses</code> </p> </li> <li> <p> <code>/start/dashboards</code> </p> </li> <li> <p> <code>/start/favorites</code> </p> </li> <li> <p> <code>/dashboards/DashboardId</code>. <i>DashboardId</i> is the actual ID key from the Amazon QuickSight console URL of the dashboard.</p> </li> <li> <p> <code>/analyses/AnalysisId</code>. <i>AnalysisId</i> is the actual ID key from the Amazon QuickSight console URL of the analysis.</p> </li> </ul>',
    ),
  ),
  'FeatureConfigurations?': type(RegisteredUserConsoleFeatureConfigurationsSchema).and(
    type('unknown').describe(
      'The embedding configuration of an embedded Amazon QuickSight console.',
    ),
  ),
})
  .describe('Information about the Amazon QuickSight console that you want to embed.')
  .configure({ ref: 'RegisteredUserQuickSightConsoleEmbeddingConfiguration' })

export type RegisteredUserQuickSightConsoleEmbeddingConfiguration =
  typeof RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema.infer

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = type({
  'InitialTopicId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the Q topic that you want to make the starting topic in the Q search bar. You can find a topic ID by navigating to the Topics pane in the Amazon QuickSight application and opening a topic. The ID is in the URL for the topic that you open.</p> <p>If you don't specify an initial topic, a list of all shared topics is shown in the Q bar for your readers. When you select an initial topic, you can specify whether or not readers are allowed to select other topics from the available ones in the list.</p>",
    ),
  ),
})
  .describe('Information about the Q search bar embedding experience.')
  .configure({ ref: 'RegisteredUserQSearchBarEmbeddingConfiguration' })

export type RegisteredUserQSearchBarEmbeddingConfiguration =
  typeof RegisteredUserQSearchBarEmbeddingConfigurationSchema.infer

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = type({
  InitialDashboardVisualId: type(DashboardVisualIdSchema).and(
    type('unknown').describe(
      '<p>The visual ID for the visual that you want the user to embed. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
})
  .describe(
    'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  )
  .configure({ ref: 'RegisteredUserDashboardVisualEmbeddingConfiguration' })

export type RegisteredUserDashboardVisualEmbeddingConfiguration =
  typeof RegisteredUserDashboardVisualEmbeddingConfigurationSchema.infer

export const QuickSightUserNotFoundExceptionSchema = type('unknown').configure({
  ref: 'QuickSightUserNotFoundException',
})

export type QuickSightUserNotFoundException = typeof QuickSightUserNotFoundExceptionSchema.infer

export const GetDashboardEmbedUrlResponseSchema = type({
  'EmbedUrl?': type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'A single-use URL that you can put into your server-side webpage to embed your dashboard. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})
  .describe('Output returned from the <code>GetDashboardEmbedUrl</code> operation.')
  .configure({ ref: 'GetDashboardEmbedUrlResponse' })

export type GetDashboardEmbedUrlResponse = typeof GetDashboardEmbedUrlResponseSchema.infer

export const DomainNotWhitelistedExceptionSchema = type('unknown').configure({
  ref: 'DomainNotWhitelistedException',
})

export type DomainNotWhitelistedException = typeof DomainNotWhitelistedExceptionSchema.infer

export const IdentityTypeNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'IdentityTypeNotSupportedException',
})

export type IdentityTypeNotSupportedException = typeof IdentityTypeNotSupportedExceptionSchema.infer

export const GetSessionEmbedUrlResponseSchema = type({
  'EmbedUrl?': type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'A single-use URL that you can put into your server-side web page to embed your Amazon QuickSight session. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'GetSessionEmbedUrlResponse' })

export type GetSessionEmbedUrlResponse = typeof GetSessionEmbedUrlResponseSchema.infer

export const AnalysisSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the analysis.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis. This ID displays in the URL.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe(
      'The name of the analysis. This name is displayed in the Amazon QuickSight console. ',
    ),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The last known status for the analysis.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was last updated.'),
  ),
})
  .describe('The summary metadata that describes an analysis.')
  .configure({ ref: 'AnalysisSummary' })

export type AnalysisSummary = typeof AnalysisSummarySchema.infer

export const AnalysisSummaryListSchema = type(type(AnalysisSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'AnalysisSummaryList' })

export type AnalysisSummaryList = typeof AnalysisSummaryListSchema.infer

export const ListAnalysesResponseSchema = type({
  'AnalysisSummaryList?': type(AnalysisSummaryListSchema).and(
    type('unknown').describe('Metadata describing each of the analyses that are listed.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListAnalysesResponse' })

export type ListAnalysesResponse = typeof ListAnalysesResponseSchema.infer

export const DashboardVersionSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard version was created.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(type('unknown').describe('Version number.')),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(type('unknown').describe('Source entity ARN.')),
  'Description?': type(VersionDescriptionSchema).and(type('unknown').describe('Description.')),
})
  .describe('Dashboard version summary.')
  .configure({ ref: 'DashboardVersionSummary' })

export type DashboardVersionSummary = typeof DashboardVersionSummarySchema.infer

export const DashboardVersionSummaryListSchema = type(type(DashboardVersionSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DashboardVersionSummaryList' })

export type DashboardVersionSummaryList = typeof DashboardVersionSummaryListSchema.infer

export const ListDashboardVersionsResponseSchema = type({
  'DashboardVersionSummaryList?': type(DashboardVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains information about each version of the dashboard.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListDashboardVersionsResponse' })

export type ListDashboardVersionsResponse = typeof ListDashboardVersionsResponseSchema.infer

export const DashboardSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('Dashboard ID.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('A display name for the dashboard.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was updated.'),
  ),
  'PublishedVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('Published version number.'),
  ),
  'LastPublishedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was published.'),
  ),
})
  .describe('Dashboard summary.')
  .configure({ ref: 'DashboardSummary' })

export type DashboardSummary = typeof DashboardSummarySchema.infer

export const DashboardSummaryListSchema = type(type(DashboardSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'DashboardSummaryList' })

export type DashboardSummaryList = typeof DashboardSummaryListSchema.infer

export const ListDashboardsResponseSchema = type({
  'DashboardSummaryList?': type(DashboardSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about the dashboards.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListDashboardsResponse' })

export type ListDashboardsResponse = typeof ListDashboardsResponseSchema.infer

export const DataSetSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the dataset.')),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the dataset.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dataset was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dataset was updated.'),
  ),
  'ImportMode?': type(DataSetImportModeSchema).and(
    type('unknown').describe(
      'A value that indicates whether you want to import the data into SPICE.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe('The row-level security configuration for the dataset.'),
  ),
  'RowLevelPermissionTagConfigurationApplied?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the row level permission tags are applied.'),
  ),
  'ColumnLevelPermissionRulesApplied?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates if the dataset has column level permission configured.',
    ),
  ),
})
  .describe('Dataset summary.')
  .configure({ ref: 'DataSetSummary' })

export type DataSetSummary = typeof DataSetSummarySchema.infer

export const DataSetSummaryListSchema = type(DataSetSummarySchema)
  .array()
  .configure({ ref: 'DataSetSummaryList' })

export type DataSetSummaryList = typeof DataSetSummaryListSchema.infer

export const ListDataSetsResponseSchema = type({
  'DataSetSummaries?': type(DataSetSummaryListSchema).and(
    type('unknown').describe('The list of dataset summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListDataSetsResponse' })

export type ListDataSetsResponse = typeof ListDataSetsResponseSchema.infer

export const DataSourceListSchema = type(DataSourceSchema)
  .array()
  .configure({ ref: 'DataSourceList' })

export type DataSourceList = typeof DataSourceListSchema.infer

export const ListDataSourcesResponseSchema = type({
  'DataSources?': type(DataSourceListSchema).and(
    type('unknown').describe('A list of data sources.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListDataSourcesResponse' })

export type ListDataSourcesResponse = typeof ListDataSourcesResponseSchema.infer

export const MemberIdArnPairSchema = type({
  'MemberId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the member.'),
  ),
  'MemberArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the member.'),
  ),
})
  .describe('An object that consists of a member Amazon Resource Name (ARN) and a member ID.')
  .configure({ ref: 'MemberIdArnPair' })

export type MemberIdArnPair = typeof MemberIdArnPairSchema.infer

export const FolderMemberListSchema = type(type(MemberIdArnPairSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'FolderMemberList' })

export type FolderMemberList = typeof FolderMemberListSchema.infer

export const ListFolderMembersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderMemberList?': type(FolderMemberListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListFolderMembersResponse' })

export type ListFolderMembersResponse = typeof ListFolderMembersResponseSchema.infer

export const FolderSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Name?': type(FolderNameSchema).and(type('unknown').describe('The display name of the folder.')),
  'FolderType?': type(FolderTypeSchema).and(type('unknown').describe('The type of folder.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was last updated.'),
  ),
})
  .describe('A summary of information about an existing Amazon QuickSight folder. ')
  .configure({ ref: 'FolderSummary' })

export type FolderSummary = typeof FolderSummarySchema.infer

export const FolderSummaryListSchema = type(type(FolderSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'FolderSummaryList' })

export type FolderSummaryList = typeof FolderSummaryListSchema.infer

export const ListFoldersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderSummaryList?': type(FolderSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListFoldersResponse' })

export type ListFoldersResponse = typeof ListFoldersResponseSchema.infer

export const GroupMemberListSchema = type(GroupMemberSchema)
  .array()
  .configure({ ref: 'GroupMemberList' })

export type GroupMemberList = typeof GroupMemberListSchema.infer

export const ListGroupMembershipsResponseSchema = type({
  'GroupMemberList?': type(GroupMemberListSchema).and(
    type('unknown').describe('The list of the members of the group.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListGroupMembershipsResponse' })

export type ListGroupMembershipsResponse = typeof ListGroupMembershipsResponseSchema.infer

export const GroupListSchema = type(GroupSchema).array().configure({ ref: 'GroupList' })

export type GroupList = typeof GroupListSchema.infer

export const ListGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(type('unknown').describe('The list of the groups.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListGroupsResponse' })

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const IAMPolicyAssignmentSummarySchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('Assignment name.'),
  ),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('Assignment status.'),
  ),
})
  .describe('IAM policy assignment summary.')
  .configure({ ref: 'IAMPolicyAssignmentSummary' })

export type IAMPolicyAssignmentSummary = typeof IAMPolicyAssignmentSummarySchema.infer

export const IAMPolicyAssignmentSummaryListSchema = type(IAMPolicyAssignmentSummarySchema)
  .array()
  .configure({ ref: 'IAMPolicyAssignmentSummaryList' })

export type IAMPolicyAssignmentSummaryList = typeof IAMPolicyAssignmentSummaryListSchema.infer

export const ListIAMPolicyAssignmentsResponseSchema = type({
  'IAMPolicyAssignments?': type(IAMPolicyAssignmentSummaryListSchema).and(
    type('unknown').describe('Information describing the IAM policy assignments.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListIAMPolicyAssignmentsResponse' })

export type ListIAMPolicyAssignmentsResponse = typeof ListIAMPolicyAssignmentsResponseSchema.infer

export const ActiveIAMPolicyAssignmentSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('A name for the IAM policy assignment.'),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})
  .describe('The active Identity and Access Management (IAM) policy assignment.')
  .configure({ ref: 'ActiveIAMPolicyAssignment' })

export type ActiveIAMPolicyAssignment = typeof ActiveIAMPolicyAssignmentSchema.infer

export const ActiveIAMPolicyAssignmentListSchema = type(ActiveIAMPolicyAssignmentSchema)
  .array()
  .configure({ ref: 'ActiveIAMPolicyAssignmentList' })

export type ActiveIAMPolicyAssignmentList = typeof ActiveIAMPolicyAssignmentListSchema.infer

export const ListIAMPolicyAssignmentsForUserResponseSchema = type({
  'ActiveAssignments?': type(ActiveIAMPolicyAssignmentListSchema).and(
    type('unknown').describe('The active assignments for this user.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListIAMPolicyAssignmentsForUserResponse' })

export type ListIAMPolicyAssignmentsForUserResponse =
  typeof ListIAMPolicyAssignmentsForUserResponseSchema.infer

export const IngestionsSchema = type(IngestionSchema).array().configure({ ref: 'Ingestions' })

export type Ingestions = typeof IngestionsSchema.infer

export const ListIngestionsResponseSchema = type({
  'Ingestions?': type(IngestionsSchema).and(type('unknown').describe('A list of the ingestions.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListIngestionsResponse' })

export type ListIngestionsResponse = typeof ListIngestionsResponseSchema.infer

export const NamespacesSchema = type(NamespaceInfoV2Schema).array().configure({ ref: 'Namespaces' })

export type Namespaces = typeof NamespacesSchema.infer

export const ListNamespacesResponseSchema = type({
  'Namespaces?': type(NamespacesSchema).and(
    type('unknown').describe(
      'The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web Services Region, notification email address, creation status, and identity store.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique pagination token that can be used in a subsequent request. Receiving <code>NextToken</code> in your response inticates that there is more data that can be returned. To receive the data, make another <code>ListNamespaces</code> API call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a <code>ListNamespaces</code> API call with an expired token, you will receive a <code>HTTP 400 InvalidNextTokenException</code> error.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListNamespacesResponse' })

export type ListNamespacesResponse = typeof ListNamespacesResponseSchema.infer

export const RefreshSchedulesSchema = type(
  type(RefreshScheduleSchema).and(
    type('unknown').describe('A list of <code>RefreshSchedule</code> objects.'),
  ),
)
  .array()
  .configure({ ref: 'RefreshSchedules' })

export type RefreshSchedules = typeof RefreshSchedulesSchema.infer

export const ListRefreshSchedulesResponseSchema = type({
  'RefreshSchedules?': type(RefreshSchedulesSchema).and(
    type('unknown').describe('The list of refresh schedules for the dataset.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListRefreshSchedulesResponse' })

export type ListRefreshSchedulesResponse = typeof ListRefreshSchedulesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TemplateAliasListSchema = type(type(TemplateAliasSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TemplateAliasList' })

export type TemplateAliasList = typeof TemplateAliasListSchema.infer

export const ListTemplateAliasesResponseSchema = type({
  'TemplateAliasList?': type(TemplateAliasListSchema).and(
    type('unknown').describe("A structure containing the list of the template's aliases."),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListTemplateAliasesResponse' })

export type ListTemplateAliasesResponse = typeof ListTemplateAliasesResponseSchema.infer

export const TemplateVersionSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template version.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this template version was created.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the template version.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the template version.'),
  ),
})
  .describe('The template version.')
  .configure({ ref: 'TemplateVersionSummary' })

export type TemplateVersionSummary = typeof TemplateVersionSummarySchema.infer

export const TemplateVersionSummaryListSchema = type(type(TemplateVersionSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TemplateVersionSummaryList' })

export type TemplateVersionSummaryList = typeof TemplateVersionSummaryListSchema.infer

export const ListTemplateVersionsResponseSchema = type({
  'TemplateVersionSummaryList?': type(TemplateVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure containing a list of all the versions of the specified template.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListTemplateVersionsResponse' })

export type ListTemplateVersionsResponse = typeof ListTemplateVersionsResponseSchema.infer

export const TemplateSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('A summary of a template.')),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('A display name for the template.'),
  ),
  'LatestVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'A structure containing a list of version numbers for the template summary.',
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this template was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this template was updated.'),
  ),
})
  .describe('The template summary.')
  .configure({ ref: 'TemplateSummary' })

export type TemplateSummary = typeof TemplateSummarySchema.infer

export const TemplateSummaryListSchema = type(type(TemplateSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'TemplateSummaryList' })

export type TemplateSummaryList = typeof TemplateSummaryListSchema.infer

export const ListTemplatesResponseSchema = type({
  'TemplateSummaryList?': type(TemplateSummaryListSchema).and(
    type('unknown').describe('A structure containing information about the templates in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListTemplatesResponse' })

export type ListTemplatesResponse = typeof ListTemplatesResponseSchema.infer

export const ThemeAliasListSchema = type(type(ThemeAliasSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ThemeAliasList' })

export type ThemeAliasList = typeof ThemeAliasListSchema.infer

export const ListThemeAliasesResponseSchema = type({
  'ThemeAliasList?': type(ThemeAliasListSchema).and(
    type('unknown').describe("A structure containing the list of the theme's aliases."),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListThemeAliasesResponse' })

export type ListThemeAliasesResponse = typeof ListThemeAliasesResponseSchema.infer

export const ThemeVersionSummarySchema = type({
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme version.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme version.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the theme version.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme version was created.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the theme version.'),
  ),
})
  .describe('The theme version.')
  .configure({ ref: 'ThemeVersionSummary' })

export type ThemeVersionSummary = typeof ThemeVersionSummarySchema.infer

export const ThemeVersionSummaryListSchema = type(type(ThemeVersionSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ThemeVersionSummaryList' })

export type ThemeVersionSummaryList = typeof ThemeVersionSummaryListSchema.infer

export const ListThemeVersionsResponseSchema = type({
  'ThemeVersionSummaryList?': type(ThemeVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure containing a list of all the versions of the specified theme.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListThemeVersionsResponse' })

export type ListThemeVersionsResponse = typeof ListThemeVersionsResponseSchema.infer

export const ThemeSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Name?': type(ThemeNameSchema).and(type('unknown').describe('the display name for the theme.')),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'LatestVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The latest version number for the theme. '),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last date and time that this theme was updated.'),
  ),
})
  .describe('The theme summary.')
  .configure({ ref: 'ThemeSummary' })

export type ThemeSummary = typeof ThemeSummarySchema.infer

export const ThemeSummaryListSchema = type(type(ThemeSummarySchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ThemeSummaryList' })

export type ThemeSummaryList = typeof ThemeSummaryListSchema.infer

export const ListThemesResponseSchema = type({
  'ThemeSummaryList?': type(ThemeSummaryListSchema).and(
    type('unknown').describe('Information about the themes in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'ListThemesResponse' })

export type ListThemesResponse = typeof ListThemesResponseSchema.infer

export const ListUserGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(
    type('unknown').describe('The list of groups the user is a member of.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListUserGroupsResponse' })

export type ListUserGroupsResponse = typeof ListUserGroupsResponseSchema.infer

export const UserListSchema = type(UserSchema).array().configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'UserList?': type(UserListSchema).and(type('unknown').describe('The list of users.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'ListUsersResponse' })

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const PutDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'PutDataSetRefreshPropertiesResponse' })

export type PutDataSetRefreshPropertiesResponse =
  typeof PutDataSetRefreshPropertiesResponseSchema.infer

export const RegisterUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe("The user's user name.")),
  'UserInvitationUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'RegisterUserResponse' })

export type RegisterUserResponse = typeof RegisterUserResponseSchema.infer

export const RestoreAnalysisResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the analysis that you're restoring.",
    ),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe("The ID of the analysis that you're restoring. "),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'RestoreAnalysisResponse' })

export type RestoreAnalysisResponse = typeof RestoreAnalysisResponseSchema.infer

export const SearchAnalysesResponseSchema = type({
  'AnalysisSummaryList?': type(AnalysisSummaryListSchema).and(
    type('unknown').describe('Metadata describing the analyses that you searched for.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request. '),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'SearchAnalysesResponse' })

export type SearchAnalysesResponse = typeof SearchAnalysesResponseSchema.infer

export const FilterOperatorSchema = type("'StringEquals' | 'StringLike'").configure({
  ref: 'FilterOperator',
})

export type FilterOperator = typeof FilterOperatorSchema.infer

export const AnalysisFilterAttributeSchema = type(
  "'QUICKSIGHT_USER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'ANALYSIS_NAME'",
).configure({ ref: 'AnalysisFilterAttribute' })

export type AnalysisFilterAttribute = typeof AnalysisFilterAttributeSchema.infer

export const AnalysisSearchFilterSchema = type({
  'Operator?': type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"ANALYSIS_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>ANALYSIS_NAME</code>.</p>',
    ),
  ),
  'Name?': type(AnalysisFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the analysis\' owners or viewers are returned. Implicit permissions from folders or groups are considered. </p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the analysis are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or viewers of the analyses are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>ANALYSIS_NAME</code>: Any analyses whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example <code>"Value"</code>. An example is <code>"arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
})
  .describe('A filter that you apply when searching for one or more analyses.')
  .configure({ ref: 'AnalysisSearchFilter' })

export type AnalysisSearchFilter = typeof AnalysisSearchFilterSchema.infer

export const SearchDashboardsResponseSchema = type({
  'DashboardSummaryList?': type(DashboardSummaryListSchema).and(
    type('unknown').describe(
      'The list of dashboards owned by the user specified in <code>Filters</code> in your request.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'SearchDashboardsResponse' })

export type SearchDashboardsResponse = typeof SearchDashboardsResponseSchema.infer

export const DashboardFilterAttributeSchema = type(
  "'QUICKSIGHT_USER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DASHBOARD_NAME'",
).configure({ ref: 'DashboardFilterAttribute' })

export type DashboardFilterAttribute = typeof DashboardFilterAttributeSchema.infer

export const DashboardSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"DASHBOARD_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DASHBOARD_NAME</code>.</p>',
    ),
  ),
  'Name?': type(DashboardFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the dashboards\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as the only owner of the dashboard are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners or viewers of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DASHBOARD_NAME</code>: Any dashboards whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>. ',
    ),
  ),
})
  .describe('A filter that you apply when searching for dashboards. ')
  .configure({ ref: 'DashboardSearchFilter' })

export type DashboardSearchFilter = typeof DashboardSearchFilterSchema.infer

export const SearchDataSetsResponseSchema = type({
  'DataSetSummaries?': type(DataSetSummaryListSchema).and(
    type('unknown').describe(
      'A <code>DataSetSummaries</code> object that returns a summary of a dataset.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'SearchDataSetsResponse' })

export type SearchDataSetsResponse = typeof SearchDataSetsResponseSchema.infer

export const DataSetFilterAttributeSchema = type(
  "'QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DATASET_NAME'",
).configure({ ref: 'DataSetFilterAttribute' })

export type DataSetFilterAttribute = typeof DataSetFilterAttributeSchema.infer

export const DataSetSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose datasets you want to search in the <code>"Value"</code> field. For example, <code>"Name":"QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east- 1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the datasets you are searching for. For example, <code>"Name":"DATASET_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASET_NAME</code>.</p>',
    ),
  ),
  Name: type(DataSetFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the dataset owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners of the dataset are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as the only owner of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners if the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners or viewers of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASET_NAME</code>: Any datasets whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
})
  .describe('A filter that you apply when searching for datasets.')
  .configure({ ref: 'DataSetSearchFilter' })

export type DataSetSearchFilter = typeof DataSetSearchFilterSchema.infer

export const DataSourceSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The arn of the datasource.')),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique ID of the data source.'),
  ),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the data source.')),
  'Type?': type(DataSourceTypeSchema).and(type('unknown').describe('The type of the data source.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data source was created. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the data source was last updated. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
    ),
  ),
})
  .describe('A <code>DataSourceSummary</code> object that returns a summary of a data source.')
  .configure({ ref: 'DataSourceSummary' })

export type DataSourceSummary = typeof DataSourceSummarySchema.infer

export const DataSourceSummaryListSchema = type(DataSourceSummarySchema)
  .array()
  .configure({ ref: 'DataSourceSummaryList' })

export type DataSourceSummaryList = typeof DataSourceSummaryListSchema.infer

export const SearchDataSourcesResponseSchema = type({
  'DataSourceSummaries?': type(DataSourceSummaryListSchema).and(
    type('unknown').describe(
      'A <code>DataSourceSummaries</code> object that returns a summary of a data source.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'SearchDataSourcesResponse' })

export type SearchDataSourcesResponse = typeof SearchDataSourcesResponseSchema.infer

export const DataSourceFilterAttributeSchema = type(
  "'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DATASOURCE_NAME'",
).configure({ ref: 'DataSourceFilterAttribute' })

export type DataSourceFilterAttribute = typeof DataSourceFilterAttributeSchema.infer

export const DataSourceSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose data sources you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the data sources you are searching for. For example, <code>"Name":"DATASOURCE_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASOURCE_NAME</code>.</p>',
    ),
  ),
  Name: type(DataSourceFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "DIRECT_QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners or viewers of the data sources are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners if the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as the only owner of the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASOURCE_NAME</code>: Any data sources whose names have a substring match to the provided value are returned.</p> </li> </ul>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, for example <code>DIRECT_QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
})
  .describe('A filter that you apply when searching for data sources.')
  .configure({ ref: 'DataSourceSearchFilter' })

export type DataSourceSearchFilter = typeof DataSourceSearchFilterSchema.infer

export const SearchFoldersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderSummaryList?': type(FolderSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'SearchFoldersResponse' })

export type SearchFoldersResponse = typeof SearchFoldersResponseSchema.infer

export const FolderFilterAttributeSchema = type(
  "'PARENT_FOLDER_ARN' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'FOLDER_NAME'",
).configure({ ref: 'FolderFilterAttribute' })

export type FolderFilterAttribute = typeof FolderFilterAttributeSchema.infer

export const FolderSearchFilterSchema = type({
  'Operator?': type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"FOLDER_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>FOLDER_NAME</code>.</p>',
    ),
  ),
  'Name?': type(FolderFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of a value that you want to use in the filter. For example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the folder\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as the only owner of the folder are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners or viewers of the folders are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>FOLDER_NAME</code>: Any folders whose names have a substring match to this value will be returned.</p> </li> <li> <p> <code>PARENT_FOLDER_ARN</code>: Provide an ARN of a folder, and any folders that are directly under that parent folder are returned. If you choose to use this option and leave the value blank, all root-level folders in the account are returned. </p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item (in this example, <code>PARENT_FOLDER_ARN</code>), that you want to use as a filter. For example, <code>"Value": "arn:aws:quicksight:us-east-1:1:folder/folderId"</code>.',
    ),
  ),
})
  .describe('A filter to use to search an Amazon QuickSight folder.')
  .configure({ ref: 'FolderSearchFilter' })

export type FolderSearchFilter = typeof FolderSearchFilterSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const SearchGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(
    type('unknown').describe(
      'A list of groups in a specified namespace that match the filters you set in your <code>SearchGroups</code> request.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'SearchGroupsResponse' })

export type SearchGroupsResponse = typeof SearchGroupsResponseSchema.infer

export const GroupFilterOperatorSchema = type("'StartsWith'").configure({
  ref: 'GroupFilterOperator',
})

export type GroupFilterOperator = typeof GroupFilterOperatorSchema.infer

export const GroupFilterAttributeSchema = type("'GROUP_NAME'").configure({
  ref: 'GroupFilterAttribute',
})

export type GroupFilterAttribute = typeof GroupFilterAttributeSchema.infer

export const GroupSearchFilterSchema = type({
  Operator: type(GroupFilterOperatorSchema).and(
    type('unknown').describe(
      'The comparison operator that you want to use as a filter, for example <code>"Operator": "StartsWith"</code>. Currently, the only supported operator is <code>StartsWith</code>.',
    ),
  ),
  Name: type(GroupFilterAttributeSchema).and(
    type('unknown').describe(
      'The name of the value that you want to use as a filter, for example <code>"Name": "GROUP_NAME"</code>. Currently, the only supported name is <code>GROUP_NAME</code>.',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>GROUP_NAME</code>, that you want to use as a filter.',
    ),
  ),
})
  .describe('A <code>GroupSearchFilter</code> object that you want to apply to your search.')
  .configure({ ref: 'GroupSearchFilter' })

export type GroupSearchFilter = typeof GroupSearchFilterSchema.infer

export const TagResourceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.',
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID for the Amazon Web Services account that you want to update Amazon QuickSight customizations for.',
    ),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      "The namespace associated with the customization that you're updating.",
    ),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateAccountCustomizationResponse' })

export type UpdateAccountCustomizationResponse =
  typeof UpdateAccountCustomizationResponseSchema.infer

export const UpdateAccountSettingsResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateAccountSettingsResponse' })

export type UpdateAccountSettingsResponse = typeof UpdateAccountSettingsResponseSchema.infer

export const UpdateAnalysisResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe("The ARN of the analysis that you're updating."),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'UpdateStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The update status of the last update that was made to the analysis.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateAnalysisResponse' })

export type UpdateAnalysisResponse = typeof UpdateAnalysisResponseSchema.infer

export const UpdateAnalysisPermissionsResponseSchema = type({
  'AnalysisArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the analysis that you updated.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis that you updated permissions for.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the principals and the resource-level permissions on an analysis.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateAnalysisPermissionsResponse' })

export type UpdateAnalysisPermissionsResponse = typeof UpdateAnalysisPermissionsResponseSchema.infer

export const UpdateDashboardResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dashboard, including the version number.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateDashboardResponse' })

export type UpdateDashboardResponse = typeof UpdateDashboardResponseSchema.infer

export const UpdateDashboardPermissionsResponseSchema = type({
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions on the dashboard.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'LinkSharingConfiguration?': type(LinkSharingConfigurationSchema).and(
    type('unknown').describe(
      'Updates the permissions of a shared link to an Amazon QuickSight dashboard.',
    ),
  ),
}).configure({ ref: 'UpdateDashboardPermissionsResponse' })

export type UpdateDashboardPermissionsResponse =
  typeof UpdateDashboardPermissionsResponseSchema.infer

export const UpdateDashboardPublishedVersionResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateDashboardPublishedVersionResponse' })

export type UpdateDashboardPublishedVersionResponse =
  typeof UpdateDashboardPublishedVersionResponseSchema.infer

export const UpdateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'IngestionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'IngestionId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateDataSetResponse' })

export type UpdateDataSetResponse = typeof UpdateDataSetResponseSchema.infer

export const UpdateDataSetPermissionsResponseSchema = type({
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateDataSetPermissionsResponse' })

export type UpdateDataSetPermissionsResponse = typeof UpdateDataSetPermissionsResponseSchema.infer

export const UpdateDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'UpdateStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe("The update status of the data source's last update."),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateDataSourceResponse' })

export type UpdateDataSourceResponse = typeof UpdateDataSourceResponseSchema.infer

export const UpdateDataSourcePermissionsResponseSchema = type({
  'DataSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateDataSourcePermissionsResponse' })

export type UpdateDataSourcePermissionsResponse =
  typeof UpdateDataSourcePermissionsResponseSchema.infer

export const UpdateFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateFolderResponse' })

export type UpdateFolderResponse = typeof UpdateFolderResponseSchema.infer

export const UpdateFolderPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions for the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateFolderPermissionsResponse' })

export type UpdateFolderPermissionsResponse = typeof UpdateFolderPermissionsResponseSchema.infer

export const UpdateGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateGroupResponse' })

export type UpdateGroupResponse = typeof UpdateGroupResponseSchema.infer

export const UpdateIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('The name of the assignment or rule.'),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('The ID of the assignment.')),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy applied to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
    ),
  ),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateIAMPolicyAssignmentResponse' })

export type UpdateIAMPolicyAssignmentResponse = typeof UpdateIAMPolicyAssignmentResponseSchema.infer

export const UpdateIpRestrictionResponseSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that contains the IP rules.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request. '),
  ),
}).configure({ ref: 'UpdateIpRestrictionResponse' })

export type UpdateIpRestrictionResponse = typeof UpdateIpRestrictionResponseSchema.infer

export const UpdatePublicSharingSettingsResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdatePublicSharingSettingsResponse' })

export type UpdatePublicSharingSettingsResponse =
  typeof UpdatePublicSharingSettingsResponseSchema.infer

export const UpdateRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
}).configure({ ref: 'UpdateRefreshScheduleResponse' })

export type UpdateRefreshScheduleResponse = typeof UpdateRefreshScheduleResponseSchema.infer

export const UpdateTemplateResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the template.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the template, including the version information of the first version.',
    ),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the template.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateTemplateResponse' })

export type UpdateTemplateResponse = typeof UpdateTemplateResponseSchema.infer

export const UpdateTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(type('unknown').describe('The template alias.')),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateTemplateAliasResponse' })

export type UpdateTemplateAliasResponse = typeof UpdateTemplateAliasResponseSchema.infer

export const UpdateTemplatePermissionsResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'TemplateArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateTemplatePermissionsResponse' })

export type UpdateTemplatePermissionsResponse = typeof UpdateTemplatePermissionsResponseSchema.infer

export const UpdateThemeResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the theme.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the new version of the theme.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the theme.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateThemeResponse' })

export type UpdateThemeResponse = typeof UpdateThemeResponseSchema.infer

export const UpdateThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).configure({ ref: 'UpdateThemeAliasResponse' })

export type UpdateThemeAliasResponse = typeof UpdateThemeAliasResponseSchema.infer

export const UpdateThemePermissionsResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resulting list of resource permissions for the theme.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateThemePermissionsResponse' })

export type UpdateThemePermissionsResponse = typeof UpdateThemePermissionsResponseSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The Amazon QuickSight user.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).configure({ ref: 'UpdateUserResponse' })

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const AdditionalDashboardIdListSchema = type(type(ShortRestrictiveResourceIdSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'AdditionalDashboardIdList' })

export type AdditionalDashboardIdList = typeof AdditionalDashboardIdListSchema.infer

export const AnalysisSearchFilterListSchema = type(type(AnalysisSearchFilterSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'AnalysisSearchFilterList' })

export type AnalysisSearchFilterList = typeof AnalysisSearchFilterListSchema.infer

export const AnalysisSourceEntitySchema = type({
  'SourceTemplate?': type(AnalysisSourceTemplateSchema).and(
    type('unknown').describe('The source template for the source entity of the analysis.'),
  ),
})
  .describe('The source entity of an analysis.')
  .configure({ ref: 'AnalysisSourceEntity' })

export type AnalysisSourceEntity = typeof AnalysisSourceEntitySchema.infer

export const AnonymousUserEmbeddingExperienceConfigurationSchema = type({
  'Dashboard?': type(AnonymousUserDashboardEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
    ),
  ),
  'DashboardVisual?': type(AnonymousUserDashboardVisualEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
    ),
  ),
  'QSearchBar?': type(AnonymousUserQSearchBarEmbeddingConfigurationSchema).and(
    type('unknown').describe('The Q search bar that you want to use for anonymous user embedding.'),
  ),
})
  .describe(
    'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
  )
  .configure({ ref: 'AnonymousUserEmbeddingExperienceConfiguration' })

export type AnonymousUserEmbeddingExperienceConfiguration =
  typeof AnonymousUserEmbeddingExperienceConfigurationSchema.infer

export const ArnListSchema = type(ArnSchema).array().configure({ ref: 'ArnList' })

export type ArnList = typeof ArnListSchema.infer

export const AuthenticationMethodOptionSchema = type(
  "'IAM_AND_QUICKSIGHT' | 'IAM_ONLY' | 'ACTIVE_DIRECTORY'",
).configure({ ref: 'AuthenticationMethodOption' })

export type AuthenticationMethodOption = typeof AuthenticationMethodOptionSchema.infer

export const AwsAndAccountIdSchema = type('string')
  .and(/^(aws|[0-9]{12})$/)
  .configure({ ref: 'AwsAndAccountId' })

export type AwsAndAccountId = typeof AwsAndAccountIdSchema.infer

export const CIDRSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[1-9]))$/,
  )
  .configure({ ref: 'CIDR' })

export type CIDR = typeof CIDRSchema.infer

export const CancelIngestionRequestSchema = type({}).configure({ ref: 'CancelIngestionRequest' })

export type CancelIngestionRequest = typeof CancelIngestionRequestSchema.infer

export const CreateAccountCustomizationRequestSchema = type({
  AccountCustomization: type(AccountCustomizationSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight customizations you\'re adding in the current Amazon Web Services Region. You can add these to an Amazon Web Services account and a QuickSight namespace. </p> <p>For example, you can add a default theme by setting <code>AccountCustomization</code> to the midnight theme: <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight::aws:theme/MIDNIGHT" }</code>. Or, you can add a custom theme by specifying <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight:us-west-2:111122223333:theme/bdb844d0-0fe9-4d9d-b520-0fe602d93639" }</code>. </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of the tags that you want to attach to this resource.'),
  ),
}).configure({ ref: 'CreateAccountCustomizationRequest' })

export type CreateAccountCustomizationRequest = typeof CreateAccountCustomizationRequestSchema.infer

export const GroupsListSchema = type(StringSchema).array().configure({ ref: 'GroupsList' })

export type GroupsList = typeof GroupsListSchema.infer

export const CreateAccountSubscriptionRequestSchema = type({
  Edition: type(EditionSchema).and(
    type('unknown').describe(
      '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
    ),
  ),
  AuthenticationMethod: type(AuthenticationMethodOptionSchema).and(
    type('unknown').describe(
      '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
    ),
  ),
  AccountName: type(StringSchema).and(
    type('unknown').describe(
      "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
    ),
  ),
  NotificationEmail: type(StringSchema).and(
    type('unknown').describe(
      'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
    ),
  ),
  'ActiveDirectoryName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
    ),
  ),
  'Realm?': type(StringSchema).and(
    type('unknown').describe(
      'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
    ),
  ),
  'DirectoryId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
    ),
  ),
  'AdminGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
    ),
  ),
  'AuthorGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
    ),
  ),
  'ReaderGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
    ),
  ),
  'FirstName?': type(StringSchema).and(
    type('unknown').describe(
      'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'LastName?': type(StringSchema).and(
    type('unknown').describe(
      'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'EmailAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'ContactNumber?': type(StringSchema).and(
    type('unknown').describe(
      'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
}).configure({ ref: 'CreateAccountSubscriptionRequest' })

export type CreateAccountSubscriptionRequest = typeof CreateAccountSubscriptionRequestSchema.infer

export const ParametersSchema = type({
  'StringParameters?': type(StringParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of string.'),
  ),
  'IntegerParameters?': type(IntegerParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of integer.'),
  ),
  'DecimalParameters?': type(DecimalParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of decimal.'),
  ),
  'DateTimeParameters?': type(DateTimeParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of date-time.'),
  ),
})
  .describe("A list of Amazon QuickSight parameters and the list's override values.")
  .configure({ ref: 'Parameters' })

export type Parameters = typeof ParametersSchema.infer

export const CreateAnalysisRequestSchema = type({
  Name: type(AnalysisNameSchema).and(
    type('unknown').describe(
      "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
    ),
  ),
  'SourceEntity?': type(AnalysisSourceEntitySchema).and(
    type('unknown').describe(
      "<p>A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template and one or more datasets.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
    ),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
}).configure({ ref: 'CreateAnalysisRequest' })

export type CreateAnalysisRequest = typeof CreateAnalysisRequestSchema.infer

export const DashboardSourceEntitySchema = type({
  'SourceTemplate?': type(DashboardSourceTemplateSchema).and(
    type('unknown').describe('Source template.'),
  ),
})
  .describe('Dashboard source entity.')
  .configure({ ref: 'DashboardSourceEntity' })

export type DashboardSourceEntity = typeof DashboardSourceEntitySchema.infer

export const CreateDashboardRequestSchema = type({
  Name: type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type of parameters, and some parameters might accept multiple values. ',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
    ),
  ),
  'SourceEntity?': type(DashboardSourceEntitySchema).and(
    type('unknown').describe(
      '<p>The entity that you are using as a source when you create the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only create a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to create a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code>ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe('A description for the first version of the dashboard being created.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
    ),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
}).configure({ ref: 'CreateDashboardRequest' })

export type CreateDashboardRequest = typeof CreateDashboardRequestSchema.infer

export const CreateDataSetRequestSchema = type({
  DataSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  Name: type(ResourceNameSchema).and(type('unknown').describe('The display name for the dataset.')),
  PhysicalTableMap: type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  ImportMode: type(DataSetImportModeSchema).and(
    type('unknown').describe('Indicates whether you want to import the data into SPICE.'),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the dataset.'),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe(
      'The row-level security configuration for the data that you want to create.',
    ),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
    ),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
    ),
  ),
  'DataSetUsageConfiguration?': DataSetUsageConfigurationSchema,
}).configure({ ref: 'CreateDataSetRequest' })

export type CreateDataSetRequest = typeof CreateDataSetRequestSchema.infer

export const DataSourceCredentialsSchema = type({
  'CredentialPair?': type(CredentialPairSchema).and(
    type('unknown').describe(
      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
    ),
  ),
  'CopySourceArn?': type(CopySourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
    ),
  ),
  'SecretArn?': type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
    ),
  ),
})
  .describe(
    'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  )
  .configure({ ref: 'DataSourceCredentials' })

export type DataSourceCredentials = typeof DataSourceCredentialsSchema.infer

export const CreateDataSourceRequestSchema = type({
  DataSourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  Type: type(DataSourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
    ),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source.',
    ),
  ),
  'Credentials?': type(DataSourceCredentialsSchema).and(
    type('unknown').describe(
      'The credentials Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the data source.'),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
    ),
  ),
}).configure({ ref: 'CreateDataSourceRequest' })

export type CreateDataSourceRequest = typeof CreateDataSourceRequestSchema.infer

export const CreateFolderMembershipRequestSchema = type({}).configure({
  ref: 'CreateFolderMembershipRequest',
})

export type CreateFolderMembershipRequest = typeof CreateFolderMembershipRequestSchema.infer

export const CreateFolderRequestSchema = type({
  'Name?': type(FolderNameSchema).and(type('unknown').describe('The name of the folder.')),
  'FolderType?': type(FolderTypeSchema).and(
    type('unknown').describe(
      'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
    ),
  ),
  'ParentFolderArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Tags for the folder.')),
}).configure({ ref: 'CreateFolderRequest' })

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateGroupMembershipRequestSchema = type({}).configure({
  ref: 'CreateGroupMembershipRequest',
})

export type CreateGroupMembershipRequest = typeof CreateGroupMembershipRequestSchema.infer

export const CreateGroupRequestSchema = type({
  GroupName: type(GroupNameSchema).and(
    type('unknown').describe('A name for the group that you want to create.'),
  ),
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('A description for the group that you want to create.'),
  ),
})
  .describe('The request object for this operation. ')
  .configure({ ref: 'CreateGroupRequest' })

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const CreateIAMPolicyAssignmentRequestSchema = type({
  AssignmentName: type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe(
      'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
    ),
  ),
  AssignmentStatus: type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
    ),
  ),
}).configure({ ref: 'CreateIAMPolicyAssignmentRequest' })

export type CreateIAMPolicyAssignmentRequest = typeof CreateIAMPolicyAssignmentRequestSchema.infer

export const CreateIngestionRequestSchema = type({
  'IngestionType?': type(IngestionTypeSchema).and(
    type('unknown').describe('The type of ingestion that you want to create.'),
  ),
}).configure({ ref: 'CreateIngestionRequest' })

export type CreateIngestionRequest = typeof CreateIngestionRequestSchema.infer

export const CreateNamespaceRequestSchema = type({
  Namespace: type(NamespaceSchema).and(
    type('unknown').describe('The name that you want to use to describe the new namespace.'),
  ),
  IdentityStore: type(IdentityStoreSchema).and(
    type('unknown').describe(
      'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      "The tags that you want to associate with the namespace that you're creating.",
    ),
  ),
}).configure({ ref: 'CreateNamespaceRequest' })

export type CreateNamespaceRequest = typeof CreateNamespaceRequestSchema.infer

export const CreateRefreshScheduleRequestSchema = type({
  Schedule: type(RefreshScheduleSchema).and(type('unknown').describe('The refresh schedule.')),
}).configure({ ref: 'CreateRefreshScheduleRequest' })

export type CreateRefreshScheduleRequest = typeof CreateRefreshScheduleRequestSchema.infer

export const CreateTemplateAliasRequestSchema = type({
  TemplateVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template.'),
  ),
}).configure({ ref: 'CreateTemplateAliasRequest' })

export type CreateTemplateAliasRequest = typeof CreateTemplateAliasRequestSchema.infer

export const TemplateSourceEntitySchema = type({
  'SourceAnalysis?': type(TemplateSourceAnalysisSchema).and(
    type('unknown').describe('The source analysis, if it is based on an analysis.'),
  ),
  'SourceTemplate?': type(TemplateSourceTemplateSchema).and(
    type('unknown').describe('The source template, if it is based on an template.'),
  ),
})
  .describe('The source entity of the template.')
  .configure({ ref: 'TemplateSourceEntity' })

export type TemplateSourceEntity = typeof TemplateSourceEntitySchema.infer

export const CreateTemplateRequestSchema = type({
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('A display name for the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template. '),
  ),
  'SourceEntity?': type(TemplateSourceEntitySchema).and(
    type('unknown').describe(
      "<p>The entity that you are using as a source when you create the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
    ),
  ),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
}).configure({ ref: 'CreateTemplateRequest' })

export type CreateTemplateRequest = typeof CreateTemplateRequestSchema.infer

export const CreateThemeAliasRequestSchema = type({
  ThemeVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme.'),
  ),
}).configure({ ref: 'CreateThemeAliasRequest' })

export type CreateThemeAliasRequest = typeof CreateThemeAliasRequestSchema.infer

export const CreateThemeRequestSchema = type({
  Name: type(ThemeNameSchema).and(type('unknown').describe('A display name for the theme.')),
  BaseThemeId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
    ),
  ),
  Configuration: type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains the theme display properties.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A valid grouping of resource permissions to apply to the new theme. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
    ),
  ),
}).configure({ ref: 'CreateThemeRequest' })

export type CreateThemeRequest = typeof CreateThemeRequestSchema.infer

export const DashboardSearchFilterListSchema = type(type(DashboardSearchFilterSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'DashboardSearchFilterList' })

export type DashboardSearchFilterList = typeof DashboardSearchFilterListSchema.infer

export const DataSetSearchFilterListSchema = type(type(DataSetSearchFilterSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'DataSetSearchFilterList' })

export type DataSetSearchFilterList = typeof DataSetSearchFilterListSchema.infer

export const DataSourceSearchFilterListSchema = type(type(DataSourceSearchFilterSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'DataSourceSearchFilterList' })

export type DataSourceSearchFilterList = typeof DataSourceSearchFilterListSchema.infer

export const DeleteAccountCustomizationRequestSchema = type({}).configure({
  ref: 'DeleteAccountCustomizationRequest',
})

export type DeleteAccountCustomizationRequest = typeof DeleteAccountCustomizationRequestSchema.infer

export const DeleteAccountSubscriptionRequestSchema = type({}).configure({
  ref: 'DeleteAccountSubscriptionRequest',
})

export type DeleteAccountSubscriptionRequest = typeof DeleteAccountSubscriptionRequestSchema.infer

export const RecoveryWindowInDaysSchema = type(
  'number.integer >= 7 & number.integer <= 30',
).configure({ ref: 'RecoveryWindowInDays' })

export type RecoveryWindowInDays = typeof RecoveryWindowInDaysSchema.infer

export const DeleteAnalysisRequestSchema = type({}).configure({ ref: 'DeleteAnalysisRequest' })

export type DeleteAnalysisRequest = typeof DeleteAnalysisRequestSchema.infer

export const DeleteDashboardRequestSchema = type({}).configure({ ref: 'DeleteDashboardRequest' })

export type DeleteDashboardRequest = typeof DeleteDashboardRequestSchema.infer

export const DeleteDataSetRefreshPropertiesRequestSchema = type({}).configure({
  ref: 'DeleteDataSetRefreshPropertiesRequest',
})

export type DeleteDataSetRefreshPropertiesRequest =
  typeof DeleteDataSetRefreshPropertiesRequestSchema.infer

export const DeleteDataSetRequestSchema = type({}).configure({ ref: 'DeleteDataSetRequest' })

export type DeleteDataSetRequest = typeof DeleteDataSetRequestSchema.infer

export const DeleteDataSourceRequestSchema = type({}).configure({ ref: 'DeleteDataSourceRequest' })

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequestSchema.infer

export const DeleteFolderMembershipRequestSchema = type({}).configure({
  ref: 'DeleteFolderMembershipRequest',
})

export type DeleteFolderMembershipRequest = typeof DeleteFolderMembershipRequestSchema.infer

export const DeleteFolderRequestSchema = type({}).configure({ ref: 'DeleteFolderRequest' })

export type DeleteFolderRequest = typeof DeleteFolderRequestSchema.infer

export const DeleteGroupMembershipRequestSchema = type({}).configure({
  ref: 'DeleteGroupMembershipRequest',
})

export type DeleteGroupMembershipRequest = typeof DeleteGroupMembershipRequestSchema.infer

export const DeleteGroupRequestSchema = type({}).configure({ ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteIAMPolicyAssignmentRequestSchema = type({}).configure({
  ref: 'DeleteIAMPolicyAssignmentRequest',
})

export type DeleteIAMPolicyAssignmentRequest = typeof DeleteIAMPolicyAssignmentRequestSchema.infer

export const DeleteNamespaceRequestSchema = type({}).configure({ ref: 'DeleteNamespaceRequest' })

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequestSchema.infer

export const DeleteRefreshScheduleRequestSchema = type({}).configure({
  ref: 'DeleteRefreshScheduleRequest',
})

export type DeleteRefreshScheduleRequest = typeof DeleteRefreshScheduleRequestSchema.infer

export const DeleteTemplateAliasRequestSchema = type({}).configure({
  ref: 'DeleteTemplateAliasRequest',
})

export type DeleteTemplateAliasRequest = typeof DeleteTemplateAliasRequestSchema.infer

export const DeleteTemplateRequestSchema = type({}).configure({ ref: 'DeleteTemplateRequest' })

export type DeleteTemplateRequest = typeof DeleteTemplateRequestSchema.infer

export const DeleteThemeAliasRequestSchema = type({}).configure({ ref: 'DeleteThemeAliasRequest' })

export type DeleteThemeAliasRequest = typeof DeleteThemeAliasRequestSchema.infer

export const DeleteThemeRequestSchema = type({}).configure({ ref: 'DeleteThemeRequest' })

export type DeleteThemeRequest = typeof DeleteThemeRequestSchema.infer

export const DeleteUserByPrincipalIdRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DeleteUserByPrincipalIdRequest' })

export type DeleteUserByPrincipalIdRequest = typeof DeleteUserByPrincipalIdRequestSchema.infer

export const DeleteUserRequestSchema = type({}).configure({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const Boolean2Schema = type('boolean').configure({ ref: 'boolean' })

export type Boolean2 = typeof Boolean2Schema.infer

export const DescribeAccountCustomizationRequestSchema = type({}).configure({
  ref: 'DescribeAccountCustomizationRequest',
})

export type DescribeAccountCustomizationRequest =
  typeof DescribeAccountCustomizationRequestSchema.infer

export const DescribeAccountSettingsRequestSchema = type({}).configure({
  ref: 'DescribeAccountSettingsRequest',
})

export type DescribeAccountSettingsRequest = typeof DescribeAccountSettingsRequestSchema.infer

export const DescribeAccountSubscriptionRequestSchema = type({}).configure({
  ref: 'DescribeAccountSubscriptionRequest',
})

export type DescribeAccountSubscriptionRequest =
  typeof DescribeAccountSubscriptionRequestSchema.infer

export const DescribeAnalysisDefinitionRequestSchema = type({}).configure({
  ref: 'DescribeAnalysisDefinitionRequest',
})

export type DescribeAnalysisDefinitionRequest = typeof DescribeAnalysisDefinitionRequestSchema.infer

export const DescribeAnalysisPermissionsRequestSchema = type({}).configure({
  ref: 'DescribeAnalysisPermissionsRequest',
})

export type DescribeAnalysisPermissionsRequest =
  typeof DescribeAnalysisPermissionsRequestSchema.infer

export const DescribeAnalysisRequestSchema = type({}).configure({ ref: 'DescribeAnalysisRequest' })

export type DescribeAnalysisRequest = typeof DescribeAnalysisRequestSchema.infer

export const DescribeDashboardDefinitionRequestSchema = type({}).configure({
  ref: 'DescribeDashboardDefinitionRequest',
})

export type DescribeDashboardDefinitionRequest =
  typeof DescribeDashboardDefinitionRequestSchema.infer

export const DescribeDashboardPermissionsRequestSchema = type({}).configure({
  ref: 'DescribeDashboardPermissionsRequest',
})

export type DescribeDashboardPermissionsRequest =
  typeof DescribeDashboardPermissionsRequestSchema.infer

export const DescribeDashboardRequestSchema = type({}).configure({
  ref: 'DescribeDashboardRequest',
})

export type DescribeDashboardRequest = typeof DescribeDashboardRequestSchema.infer

export const DescribeDataSetPermissionsRequestSchema = type({}).configure({
  ref: 'DescribeDataSetPermissionsRequest',
})

export type DescribeDataSetPermissionsRequest = typeof DescribeDataSetPermissionsRequestSchema.infer

export const DescribeDataSetRefreshPropertiesRequestSchema = type({}).configure({
  ref: 'DescribeDataSetRefreshPropertiesRequest',
})

export type DescribeDataSetRefreshPropertiesRequest =
  typeof DescribeDataSetRefreshPropertiesRequestSchema.infer

export const DescribeDataSetRequestSchema = type({}).configure({ ref: 'DescribeDataSetRequest' })

export type DescribeDataSetRequest = typeof DescribeDataSetRequestSchema.infer

export const DescribeDataSourcePermissionsRequestSchema = type({}).configure({
  ref: 'DescribeDataSourcePermissionsRequest',
})

export type DescribeDataSourcePermissionsRequest =
  typeof DescribeDataSourcePermissionsRequestSchema.infer

export const DescribeDataSourceRequestSchema = type({}).configure({
  ref: 'DescribeDataSourceRequest',
})

export type DescribeDataSourceRequest = typeof DescribeDataSourceRequestSchema.infer

export const DescribeFolderPermissionsRequestSchema = type({}).configure({
  ref: 'DescribeFolderPermissionsRequest',
})

export type DescribeFolderPermissionsRequest = typeof DescribeFolderPermissionsRequestSchema.infer

export const DescribeFolderRequestSchema = type({}).configure({ ref: 'DescribeFolderRequest' })

export type DescribeFolderRequest = typeof DescribeFolderRequestSchema.infer

export const DescribeFolderResolvedPermissionsRequestSchema = type({}).configure({
  ref: 'DescribeFolderResolvedPermissionsRequest',
})

export type DescribeFolderResolvedPermissionsRequest =
  typeof DescribeFolderResolvedPermissionsRequestSchema.infer

export const DescribeGroupMembershipRequestSchema = type({}).configure({
  ref: 'DescribeGroupMembershipRequest',
})

export type DescribeGroupMembershipRequest = typeof DescribeGroupMembershipRequestSchema.infer

export const DescribeGroupRequestSchema = type({}).configure({ ref: 'DescribeGroupRequest' })

export type DescribeGroupRequest = typeof DescribeGroupRequestSchema.infer

export const DescribeIAMPolicyAssignmentRequestSchema = type({}).configure({
  ref: 'DescribeIAMPolicyAssignmentRequest',
})

export type DescribeIAMPolicyAssignmentRequest =
  typeof DescribeIAMPolicyAssignmentRequestSchema.infer

export const DescribeIngestionRequestSchema = type({}).configure({
  ref: 'DescribeIngestionRequest',
})

export type DescribeIngestionRequest = typeof DescribeIngestionRequestSchema.infer

export const DescribeIpRestrictionRequestSchema = type({}).configure({
  ref: 'DescribeIpRestrictionRequest',
})

export type DescribeIpRestrictionRequest = typeof DescribeIpRestrictionRequestSchema.infer

export const DescribeNamespaceRequestSchema = type({}).configure({
  ref: 'DescribeNamespaceRequest',
})

export type DescribeNamespaceRequest = typeof DescribeNamespaceRequestSchema.infer

export const DescribeRefreshScheduleRequestSchema = type({}).configure({
  ref: 'DescribeRefreshScheduleRequest',
})

export type DescribeRefreshScheduleRequest = typeof DescribeRefreshScheduleRequestSchema.infer

export const DescribeTemplateAliasRequestSchema = type({}).configure({
  ref: 'DescribeTemplateAliasRequest',
})

export type DescribeTemplateAliasRequest = typeof DescribeTemplateAliasRequestSchema.infer

export const DescribeTemplateDefinitionRequestSchema = type({}).configure({
  ref: 'DescribeTemplateDefinitionRequest',
})

export type DescribeTemplateDefinitionRequest = typeof DescribeTemplateDefinitionRequestSchema.infer

export const DescribeTemplatePermissionsRequestSchema = type({}).configure({
  ref: 'DescribeTemplatePermissionsRequest',
})

export type DescribeTemplatePermissionsRequest =
  typeof DescribeTemplatePermissionsRequestSchema.infer

export const DescribeTemplateRequestSchema = type({}).configure({ ref: 'DescribeTemplateRequest' })

export type DescribeTemplateRequest = typeof DescribeTemplateRequestSchema.infer

export const DescribeThemeAliasRequestSchema = type({}).configure({
  ref: 'DescribeThemeAliasRequest',
})

export type DescribeThemeAliasRequest = typeof DescribeThemeAliasRequestSchema.infer

export const DescribeThemePermissionsRequestSchema = type({}).configure({
  ref: 'DescribeThemePermissionsRequest',
})

export type DescribeThemePermissionsRequest = typeof DescribeThemePermissionsRequestSchema.infer

export const DescribeThemeRequestSchema = type({}).configure({ ref: 'DescribeThemeRequest' })

export type DescribeThemeRequest = typeof DescribeThemeRequestSchema.infer

export const DescribeUserRequestSchema = type({}).configure({ ref: 'DescribeUserRequest' })

export type DescribeUserRequest = typeof DescribeUserRequestSchema.infer

export const EmbeddingIdentityTypeSchema = type("'IAM' | 'QUICKSIGHT' | 'ANONYMOUS'").configure({
  ref: 'EmbeddingIdentityType',
})

export type EmbeddingIdentityType = typeof EmbeddingIdentityTypeSchema.infer

export const EntryPointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'EntryPoint' })

export type EntryPoint = typeof EntryPointSchema.infer

export const FieldFolderPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'FieldFolderPath' })

export type FieldFolderPath = typeof FieldFolderPathSchema.infer

export const FolderSearchFilterListSchema = type(type(FolderSearchFilterSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'FolderSearchFilterList' })

export type FolderSearchFilterList = typeof FolderSearchFilterListSchema.infer

export const SessionLifetimeInMinutesSchema = type(
  'number.integer >= 15 & number.integer <= 600',
).configure({ ref: 'SessionLifetimeInMinutes' })

export type SessionLifetimeInMinutes = typeof SessionLifetimeInMinutesSchema.infer

export const SessionTagListSchema = type(type(SessionTagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'SessionTagList' })

export type SessionTagList = typeof SessionTagListSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const GenerateEmbedUrlForAnonymousUserRequestSchema = type({
  'SessionLifetimeInMinutes?': type(SessionLifetimeInMinutesSchema).and(
    type('unknown').describe(
      'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
    ),
  ),
  Namespace: type(NamespaceSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
    ),
  ),
  'SessionTags?': type(SessionTagListSchema).and(
    type('unknown').describe(
      '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  AuthorizedResourceArns: type(ArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
    ),
  ),
  ExperienceConfiguration: type(AnonymousUserEmbeddingExperienceConfigurationSchema).and(
    type('unknown').describe('The configuration of the experience that you are embedding.'),
  ),
  'AllowedDomains?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
    ),
  ),
}).configure({ ref: 'GenerateEmbedUrlForAnonymousUserRequest' })

export type GenerateEmbedUrlForAnonymousUserRequest =
  typeof GenerateEmbedUrlForAnonymousUserRequestSchema.infer

export const RegisteredUserEmbeddingExperienceConfigurationSchema = type({
  'Dashboard?': type(RegisteredUserDashboardEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The configuration details for providing a dashboard embedding experience.',
    ),
  ),
  'QuickSightConsole?': type(RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
    ),
  ),
  'QSearchBar?': type(RegisteredUserQSearchBarEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'DashboardVisual?': type(RegisteredUserDashboardVisualEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
    ),
  ),
})
  .describe(
    '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
  )
  .configure({ ref: 'RegisteredUserEmbeddingExperienceConfiguration' })

export type RegisteredUserEmbeddingExperienceConfiguration =
  typeof RegisteredUserEmbeddingExperienceConfigurationSchema.infer

export const GenerateEmbedUrlForRegisteredUserRequestSchema = type({
  'SessionLifetimeInMinutes?': type(SessionLifetimeInMinutesSchema).and(
    type('unknown').describe(
      'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
    ),
  ),
  UserArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name for the registered user.'),
  ),
  ExperienceConfiguration: type(RegisteredUserEmbeddingExperienceConfigurationSchema).and(
    type('unknown').describe(
      'The experience you are embedding. For registered users, you can embed Amazon QuickSight dashboards, Amazon QuickSight visuals, the Amazon QuickSight Q search bar, or the entire Amazon QuickSight console.',
    ),
  ),
  'AllowedDomains?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
    ),
  ),
}).configure({ ref: 'GenerateEmbedUrlForRegisteredUserRequest' })

export type GenerateEmbedUrlForRegisteredUserRequest =
  typeof GenerateEmbedUrlForRegisteredUserRequestSchema.infer

export const GetDashboardEmbedUrlRequestSchema = type({}).configure({
  ref: 'GetDashboardEmbedUrlRequest',
})

export type GetDashboardEmbedUrlRequest = typeof GetDashboardEmbedUrlRequestSchema.infer

export const GetSessionEmbedUrlRequestSchema = type({}).configure({
  ref: 'GetSessionEmbedUrlRequest',
})

export type GetSessionEmbedUrlRequest = typeof GetSessionEmbedUrlRequestSchema.infer

export const GroupSearchFilterListSchema = type(type(GroupSearchFilterSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'GroupSearchFilterList' })

export type GroupSearchFilterList = typeof GroupSearchFilterListSchema.infer

export const IngestionMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'IngestionMaxResults' })

export type IngestionMaxResults = typeof IngestionMaxResultsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAnalysesRequestSchema = type({}).configure({ ref: 'ListAnalysesRequest' })

export type ListAnalysesRequest = typeof ListAnalysesRequestSchema.infer

export const ListDashboardVersionsRequestSchema = type({}).configure({
  ref: 'ListDashboardVersionsRequest',
})

export type ListDashboardVersionsRequest = typeof ListDashboardVersionsRequestSchema.infer

export const ListDashboardsRequestSchema = type({}).configure({ ref: 'ListDashboardsRequest' })

export type ListDashboardsRequest = typeof ListDashboardsRequestSchema.infer

export const ListDataSetsRequestSchema = type({}).configure({ ref: 'ListDataSetsRequest' })

export type ListDataSetsRequest = typeof ListDataSetsRequestSchema.infer

export const ListDataSourcesRequestSchema = type({}).configure({ ref: 'ListDataSourcesRequest' })

export type ListDataSourcesRequest = typeof ListDataSourcesRequestSchema.infer

export const ListFolderMembersRequestSchema = type({}).configure({
  ref: 'ListFolderMembersRequest',
})

export type ListFolderMembersRequest = typeof ListFolderMembersRequestSchema.infer

export const ListFoldersRequestSchema = type({}).configure({ ref: 'ListFoldersRequest' })

export type ListFoldersRequest = typeof ListFoldersRequestSchema.infer

export const ListGroupMembershipsRequestSchema = type({}).configure({
  ref: 'ListGroupMembershipsRequest',
})

export type ListGroupMembershipsRequest = typeof ListGroupMembershipsRequestSchema.infer

export const ListGroupsRequestSchema = type({}).configure({ ref: 'ListGroupsRequest' })

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ListIAMPolicyAssignmentsForUserRequestSchema = type({}).configure({
  ref: 'ListIAMPolicyAssignmentsForUserRequest',
})

export type ListIAMPolicyAssignmentsForUserRequest =
  typeof ListIAMPolicyAssignmentsForUserRequestSchema.infer

export const ListIAMPolicyAssignmentsRequestSchema = type({
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('The status of the assignments.'),
  ),
}).configure({ ref: 'ListIAMPolicyAssignmentsRequest' })

export type ListIAMPolicyAssignmentsRequest = typeof ListIAMPolicyAssignmentsRequestSchema.infer

export const ListIngestionsRequestSchema = type({}).configure({ ref: 'ListIngestionsRequest' })

export type ListIngestionsRequest = typeof ListIngestionsRequestSchema.infer

export const ListNamespacesRequestSchema = type({}).configure({ ref: 'ListNamespacesRequest' })

export type ListNamespacesRequest = typeof ListNamespacesRequestSchema.infer

export const ListRefreshSchedulesRequestSchema = type({}).configure({
  ref: 'ListRefreshSchedulesRequest',
})

export type ListRefreshSchedulesRequest = typeof ListRefreshSchedulesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTemplateAliasesRequestSchema = type({}).configure({
  ref: 'ListTemplateAliasesRequest',
})

export type ListTemplateAliasesRequest = typeof ListTemplateAliasesRequestSchema.infer

export const ListTemplateVersionsRequestSchema = type({}).configure({
  ref: 'ListTemplateVersionsRequest',
})

export type ListTemplateVersionsRequest = typeof ListTemplateVersionsRequestSchema.infer

export const ListTemplatesRequestSchema = type({}).configure({ ref: 'ListTemplatesRequest' })

export type ListTemplatesRequest = typeof ListTemplatesRequestSchema.infer

export const ListThemeAliasesRequestSchema = type({}).configure({ ref: 'ListThemeAliasesRequest' })

export type ListThemeAliasesRequest = typeof ListThemeAliasesRequestSchema.infer

export const ListThemeVersionsRequestSchema = type({}).configure({
  ref: 'ListThemeVersionsRequest',
})

export type ListThemeVersionsRequest = typeof ListThemeVersionsRequestSchema.infer

export const ListThemesRequestSchema = type({}).configure({ ref: 'ListThemesRequest' })

export type ListThemesRequest = typeof ListThemesRequestSchema.infer

export const ListUserGroupsRequestSchema = type({}).configure({ ref: 'ListUserGroupsRequest' })

export type ListUserGroupsRequest = typeof ListUserGroupsRequestSchema.infer

export const ListUsersRequestSchema = type({}).configure({ ref: 'ListUsersRequest' })

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const PutDataSetRefreshPropertiesRequestSchema = type({
  DataSetRefreshProperties: type(DataSetRefreshPropertiesSchema).and(
    type('unknown').describe('The dataset refresh properties.'),
  ),
}).configure({ ref: 'PutDataSetRefreshPropertiesRequest' })

export type PutDataSetRefreshPropertiesRequest =
  typeof PutDataSetRefreshPropertiesRequestSchema.infer

export const RoleSessionNameSchema = type('string')
  .and(/[\w+=.@-]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RoleSessionName' })

export type RoleSessionName = typeof RoleSessionNameSchema.infer

export const RegisterUserRequestSchema = type({
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe(
      '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
    ),
  ),
  Email: type(StringSchema).and(
    type('unknown').describe('The email address of the user that you want to register.'),
  ),
  UserRole: type(UserRoleSchema).and(
    type('unknown').describe(
      "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
    ),
  ),
  'IamArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
    ),
  ),
  'SessionName?': type(RoleSessionNameSchema).and(
    type('unknown').describe(
      'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight user name that you want to create for the user you are registering.',
    ),
  ),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe(
      '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
    ),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
    ),
  ),
  'CustomFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
    ),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for a user in the external login provider.'),
  ),
}).configure({ ref: 'RegisterUserRequest' })

export type RegisterUserRequest = typeof RegisterUserRequestSchema.infer

export const RestoreAnalysisRequestSchema = type({}).configure({ ref: 'RestoreAnalysisRequest' })

export type RestoreAnalysisRequest = typeof RestoreAnalysisRequestSchema.infer

export const SearchAnalysesRequestSchema = type({
  Filters: type(AnalysisSearchFilterListSchema).and(
    type('unknown').describe(
      'The structure for the search filters that you want to apply to your search. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
}).configure({ ref: 'SearchAnalysesRequest' })

export type SearchAnalysesRequest = typeof SearchAnalysesRequestSchema.infer

export const SearchDashboardsRequestSchema = type({
  Filters: type(DashboardSearchFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
}).configure({ ref: 'SearchDashboardsRequest' })

export type SearchDashboardsRequest = typeof SearchDashboardsRequestSchema.infer

export const SearchDataSetsRequestSchema = type({
  Filters: type(DataSetSearchFilterListSchema).and(
    type('unknown').describe('The filters to apply to the search.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
}).configure({ ref: 'SearchDataSetsRequest' })

export type SearchDataSetsRequest = typeof SearchDataSetsRequestSchema.infer

export const SearchDataSourcesRequestSchema = type({
  Filters: type(DataSourceSearchFilterListSchema).and(
    type('unknown').describe('The filters to apply to the search.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
}).configure({ ref: 'SearchDataSourcesRequest' })

export type SearchDataSourcesRequest = typeof SearchDataSourcesRequestSchema.infer

export const SearchFoldersRequestSchema = type({
  Filters: type(FolderSearchFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
}).configure({ ref: 'SearchFoldersRequest' })

export type SearchFoldersRequest = typeof SearchFoldersRequestSchema.infer

export const SearchGroupsRequestSchema = type({
  Filters: type(GroupSearchFilterListSchema).and(
    type('unknown').describe(
      'The structure for the search filters that you want to apply to your search.',
    ),
  ),
}).configure({ ref: 'SearchGroupsRequest' })

export type SearchGroupsRequest = typeof SearchGroupsRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccountCustomizationRequestSchema = type({
  AccountCustomization: type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
    ),
  ),
}).configure({ ref: 'UpdateAccountCustomizationRequest' })

export type UpdateAccountCustomizationRequest = typeof UpdateAccountCustomizationRequestSchema.infer

export const UpdateAccountSettingsRequestSchema = type({
  DefaultNamespace: type(NamespaceSchema).and(
    type('unknown').describe(
      'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
    ),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
    ),
  ),
  'TerminationProtectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
    ),
  ),
}).configure({ ref: 'UpdateAccountSettingsRequest' })

export type UpdateAccountSettingsRequest = typeof UpdateAccountSettingsRequestSchema.infer

export const UpdateResourcePermissionListSchema = type(type(ResourcePermissionSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'UpdateResourcePermissionList' })

export type UpdateResourcePermissionList = typeof UpdateResourcePermissionListSchema.infer

export const UpdateAnalysisPermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the permissions to add and the principal to add them to.',
    ),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the permissions to remove and the principal to remove them from.',
    ),
  ),
}).configure({ ref: 'UpdateAnalysisPermissionsRequest' })

export type UpdateAnalysisPermissionsRequest = typeof UpdateAnalysisPermissionsRequestSchema.infer

export const UpdateAnalysisRequestSchema = type({
  Name: type(AnalysisNameSchema).and(
    type('unknown').describe(
      "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
    ),
  ),
  'SourceEntity?': type(AnalysisSourceEntitySchema).and(
    type('unknown').describe(
      "A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template and one or more datasets.",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
    ),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
}).configure({ ref: 'UpdateAnalysisRequest' })

export type UpdateAnalysisRequest = typeof UpdateAnalysisRequestSchema.infer

export const UpdateLinkPermissionListSchema = type(type(ResourcePermissionSchema).array())
  .and(type('unknown[] <= 2'))
  .configure({ ref: 'UpdateLinkPermissionList' })

export type UpdateLinkPermissionList = typeof UpdateLinkPermissionListSchema.infer

export const UpdateDashboardPermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to grant on this resource.'),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to revoke from this resource.'),
  ),
  'GrantLinkPermissions?': type(UpdateLinkPermissionListSchema).and(
    type('unknown').describe('Grants link permissions to all users in a defined namespace.'),
  ),
  'RevokeLinkPermissions?': type(UpdateLinkPermissionListSchema).and(
    type('unknown').describe('Revokes link permissions from all users in a defined namespace.'),
  ),
}).configure({ ref: 'UpdateDashboardPermissionsRequest' })

export type UpdateDashboardPermissionsRequest = typeof UpdateDashboardPermissionsRequestSchema.infer

export const UpdateDashboardPublishedVersionRequestSchema = type({}).configure({
  ref: 'UpdateDashboardPublishedVersionRequest',
})

export type UpdateDashboardPublishedVersionRequest =
  typeof UpdateDashboardPublishedVersionRequestSchema.infer

export const UpdateDashboardRequestSchema = type({
  Name: type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'SourceEntity?': type(DashboardSourceEntitySchema).and(
    type('unknown').describe(
      '<p>The entity that you are using as a source when you update the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only update a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to update a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type of parameters, and some parameters might accept multiple values.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe('A description for the first version of the dashboard being created.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
    ),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
}).configure({ ref: 'UpdateDashboardRequest' })

export type UpdateDashboardRequest = typeof UpdateDashboardRequestSchema.infer

export const UpdateDataSetPermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resource permissions that you want to grant to the dataset.'),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resource permissions that you want to revoke from the dataset.'),
  ),
}).configure({ ref: 'UpdateDataSetPermissionsRequest' })

export type UpdateDataSetPermissionsRequest = typeof UpdateDataSetPermissionsRequestSchema.infer

export const UpdateDataSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(type('unknown').describe('The display name for the dataset.')),
  PhysicalTableMap: type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  ImportMode: type(DataSetImportModeSchema).and(
    type('unknown').describe('Indicates whether you want to import the data into SPICE.'),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe(
      'The row-level security configuration for the data you want to create.',
    ),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
    ),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'DataSetUsageConfiguration?': DataSetUsageConfigurationSchema,
}).configure({ ref: 'UpdateDataSetRequest' })

export type UpdateDataSetRequest = typeof UpdateDataSetRequestSchema.infer

export const UpdateDataSourcePermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A list of resource permissions that you want to grant on the data source.',
    ),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A list of resource permissions that you want to revoke on the data source.',
    ),
  ),
}).configure({ ref: 'UpdateDataSourcePermissionsRequest' })

export type UpdateDataSourcePermissionsRequest =
  typeof UpdateDataSourcePermissionsRequestSchema.infer

export const UpdateDataSourceRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source.',
    ),
  ),
  'Credentials?': type(DataSourceCredentialsSchema).and(
    type('unknown').describe(
      'The credentials that Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
    ),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
}).configure({ ref: 'UpdateDataSourceRequest' })

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequestSchema.infer

export const UpdateFolderPermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to grant on a resource.'),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to revoke from a resource.'),
  ),
}).configure({ ref: 'UpdateFolderPermissionsRequest' })

export type UpdateFolderPermissionsRequest = typeof UpdateFolderPermissionsRequestSchema.infer

export const UpdateFolderRequestSchema = type({
  Name: type(FolderNameSchema).and(type('unknown').describe('The name of the folder.')),
}).configure({ ref: 'UpdateFolderRequest' })

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('The description for the group that you want to update.'),
  ),
}).configure({ ref: 'UpdateGroupRequest' })

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateIAMPolicyAssignmentRequestSchema = type({
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
    ),
  ),
}).configure({ ref: 'UpdateIAMPolicyAssignmentRequest' })

export type UpdateIAMPolicyAssignmentRequest = typeof UpdateIAMPolicyAssignmentRequestSchema.infer

export const UpdateIpRestrictionRequestSchema = type({
  'IpRestrictionRuleMap?': type(IpRestrictionRuleMapSchema).and(
    type('unknown').describe(
      'A map that describes the updated IP rules with CIDR ranges and descriptions.',
    ),
  ),
  'Enabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('A value that specifies whether IP rules are turned on.'),
  ),
}).configure({ ref: 'UpdateIpRestrictionRequest' })

export type UpdateIpRestrictionRequest = typeof UpdateIpRestrictionRequestSchema.infer

export const UpdatePublicSharingSettingsRequestSchema = type({
  'PublicSharingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
    ),
  ),
}).configure({ ref: 'UpdatePublicSharingSettingsRequest' })

export type UpdatePublicSharingSettingsRequest =
  typeof UpdatePublicSharingSettingsRequestSchema.infer

export const UpdateRefreshScheduleRequestSchema = type({
  Schedule: type(RefreshScheduleSchema).and(type('unknown').describe('The refresh schedule.')),
}).configure({ ref: 'UpdateRefreshScheduleRequest' })

export type UpdateRefreshScheduleRequest = typeof UpdateRefreshScheduleRequestSchema.infer

export const UpdateTemplateAliasRequestSchema = type({
  TemplateVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template.'),
  ),
}).configure({ ref: 'UpdateTemplateAliasRequest' })

export type UpdateTemplateAliasRequest = typeof UpdateTemplateAliasRequestSchema.infer

export const UpdateTemplatePermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be granted on the template. '),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be revoked from the template. '),
  ),
}).configure({ ref: 'UpdateTemplatePermissionsRequest' })

export type UpdateTemplatePermissionsRequest = typeof UpdateTemplatePermissionsRequestSchema.infer

export const UpdateTemplateRequestSchema = type({
  'SourceEntity?': type(TemplateSourceEntitySchema).and(
    type('unknown').describe(
      "<p>The entity that you are using as a source when you update the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region;. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>",
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
    ),
  ),
  'Name?': type(TemplateNameSchema).and(type('unknown').describe('The name for the template.')),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
}).configure({ ref: 'UpdateTemplateRequest' })

export type UpdateTemplateRequest = typeof UpdateTemplateRequestSchema.infer

export const UpdateThemeAliasRequestSchema = type({
  ThemeVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme that the alias should reference.'),
  ),
}).configure({ ref: 'UpdateThemeAliasRequest' })

export type UpdateThemeAliasRequest = typeof UpdateThemeAliasRequestSchema.infer

export const UpdateThemePermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be granted for the theme.'),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be revoked from the theme.'),
  ),
}).configure({ ref: 'UpdateThemePermissionsRequest' })

export type UpdateThemePermissionsRequest = typeof UpdateThemePermissionsRequestSchema.infer

export const UpdateThemeRequestSchema = type({
  'Name?': type(ThemeNameSchema).and(type('unknown').describe('The name for the theme.')),
  BaseThemeId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
    ),
  ),
  'Configuration?': type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains the theme display properties.',
    ),
  ),
}).configure({ ref: 'UpdateThemeRequest' })

export type UpdateThemeRequest = typeof UpdateThemeRequestSchema.infer

export const UpdateUserRequestSchema = type({
  Email: type(StringSchema).and(
    type('unknown').describe('The email address of the user that you want to update.'),
  ),
  Role: type(UserRoleSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
    ),
  ),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
    ),
  ),
  'UnapplyCustomPermissions?': type(BooleanSchema).and(
    type('unknown').describe(
      "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
    ),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
    ),
  ),
  'CustomFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
    ),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for a user in the external login provider.'),
  ),
}).configure({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
