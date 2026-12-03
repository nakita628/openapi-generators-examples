import { t } from 'elysia'

export const ArnSchema = t.String()

export const IngestionIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 128,
})

export const StringSchema = t.String()

export const StatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const CancelIngestionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  IngestionId: t.Optional(t.Intersect([IngestionIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ResourceExistsExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const AwsAccountIdSchema = t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })

export const NamespaceSchema = t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })

export const AccountCustomizationSchema = t.Object(
  {
    DefaultTheme: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DefaultEmailCustomizationTemplate: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
  },
)

export const CreateAccountCustomizationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
  AccountCustomization: t.Optional(t.Intersect([AccountCustomizationSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
  },
)

export const ConflictExceptionSchema = t.Unknown()

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const SignupResponseSchema = t.Object(
  {
    IAMUser: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    userLoginName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accountName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    directoryType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
  },
)

export const CreateAccountSubscriptionResponseSchema = t.Object({
  SignupResponse: t.Optional(t.Intersect([SignupResponseSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PreconditionNotMetExceptionSchema = t.Unknown()

export const ShortRestrictiveResourceIdSchema = t.String({
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 512,
})

export const ResourceStatusSchema = t.UnionEnum(
  [
    'CREATION_IN_PROGRESS',
    'CREATION_SUCCESSFUL',
    'CREATION_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_FAILED',
    'DELETED',
  ],
  { default: undefined },
)

export const CreateAnalysisResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const SensitiveStringSchema = t.String()

export const SensitiveStringListSchema = t.Array(SensitiveStringSchema)

export const StringParameterSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Values: t.Intersect([SensitiveStringListSchema, t.Unknown()]),
  },
  { description: 'A string parameter.' },
)

export const StringParameterListSchema = t.Array(StringParameterSchema, { maxItems: 100 })

export const SensitiveLongSchema = t.Integer({ maximum: 9007199254740991 })

export const SensitiveLongListSchema = t.Array(SensitiveLongSchema)

export const IntegerParameterSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Values: t.Intersect([SensitiveLongListSchema, t.Unknown()]),
  },
  { description: 'An integer parameter.' },
)

export const IntegerParameterListSchema = t.Array(IntegerParameterSchema, { maxItems: 100 })

export const SensitiveDoubleSchema = t.Number({ format: 'double' })

export const SensitiveDoubleListSchema = t.Array(SensitiveDoubleSchema)

export const DecimalParameterSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Values: t.Intersect([SensitiveDoubleListSchema, t.Unknown()]),
  },
  { description: 'A decimal parameter.' },
)

export const DecimalParameterListSchema = t.Array(DecimalParameterSchema, { maxItems: 100 })

export const SensitiveTimestampSchema = t.Date()

export const SensitiveTimestampListSchema = t.Array(SensitiveTimestampSchema)

export const DateTimeParameterSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Values: t.Intersect([SensitiveTimestampListSchema, t.Unknown()]),
  },
  { description: 'A date-time parameter.' },
)

export const DateTimeParameterListSchema = t.Array(DateTimeParameterSchema, { maxItems: 100 })

export const PrincipalSchema = t.String({ minLength: 1, maxLength: 256 })

export const ActionListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 16 })

export const ResourcePermissionSchema = t.Object(
  {
    Principal: t.Intersect([PrincipalSchema, t.Unknown()]),
    Actions: t.Intersect([ActionListSchema, t.Unknown()]),
  },
  { description: 'Permission for the resource.' },
)

export const DataSetReferenceSchema = t.Object(
  {
    DataSetPlaceholder: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    DataSetArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Dataset reference.' },
)

export const DataSetReferenceListSchema = t.Array(DataSetReferenceSchema, { minItems: 1 })

export const AnalysisSourceTemplateSchema = t.Object(
  {
    DataSetReferences: t.Intersect([DataSetReferenceListSchema, t.Unknown()]),
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'The source template of an analysis.' },
)

export const DataSetIdentifierSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DataSetIdentifierDeclarationSchema = t.Object(
  {
    Identifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
    DataSetArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'A data set.' },
)

export const DataSetIdentifierDeclarationListSchema = t.Array(DataSetIdentifierDeclarationSchema, {
  minItems: 1,
  maxItems: 50,
})

export const SheetTitleSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SheetDescriptionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SheetNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const SheetControlTitleSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ParameterNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 2048,
})

export const VisibilitySchema = t.UnionEnum(['HIDDEN', 'VISIBLE'], { default: undefined })

export const RelativeFontSizeSchema = t.UnionEnum(
  ['EXTRA_SMALL', 'SMALL', 'MEDIUM', 'LARGE', 'EXTRA_LARGE'],
  { default: undefined },
)

export const FontSizeSchema = t.Object(
  { Relative: t.Optional(t.Intersect([RelativeFontSizeSchema, t.Unknown()])) },
  { description: 'The option that determines the text display size.' },
)

export const FontDecorationSchema = t.UnionEnum(['UNDERLINE', 'NONE'], { default: undefined })

export const HexColorSchema = t.String({ pattern: '^#[A-F0-9]{6}$' })

export const FontWeightNameSchema = t.UnionEnum(['NORMAL', 'BOLD'], { default: undefined })

export const FontWeightSchema = t.Object(
  { Name: t.Optional(t.Intersect([FontWeightNameSchema, t.Unknown()])) },
  { description: 'The option that determines the text display weight, or boldness.' },
)

export const FontStyleSchema = t.UnionEnum(['NORMAL', 'ITALIC'], { default: undefined })

export const FontConfigurationSchema = t.Object(
  {
    FontSize: t.Optional(t.Intersect([FontSizeSchema, t.Unknown()])),
    FontDecoration: t.Optional(t.Intersect([FontDecorationSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    FontWeight: t.Optional(t.Intersect([FontWeightSchema, t.Unknown()])),
    FontStyle: t.Optional(t.Intersect([FontStyleSchema, t.Unknown()])),
  },
  { description: 'Configures the display properties of the given text.' },
)

export const LabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    FontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The share label options for the labels.' },
)

export const DateTimeFormatSchema = t.String({ minLength: 1, maxLength: 128 })

export const DateTimePickerControlDisplayOptionsSchema = t.Object(
  {
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    DateTimeFormat: t.Optional(t.Intersect([DateTimeFormatSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const ParameterDateTimePickerControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DisplayOptions: t.Optional(
      t.Intersect([DateTimePickerControlDisplayOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'A control from a date parameter that specifies date and time.' },
)

export const ListControlSearchOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The configuration of the search options in a list control.' },
)

export const ListControlSelectAllOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The configuration of the <code>Select all</code> options in a list control.' },
)

export const ListControlDisplayOptionsSchema = t.Object(
  {
    SearchOptions: t.Optional(t.Intersect([ListControlSearchOptionsSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([ListControlSelectAllOptionsSchema, t.Unknown()])),
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const SheetControlListTypeSchema = t.UnionEnum(['MULTI_SELECT', 'SINGLE_SELECT'], {
  default: undefined,
})

export const ParameterSelectableValueListSchema = t.Array(StringSchema, { maxItems: 50000 })

export const ColumnNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const ColumnIdentifierSchema = t.Object(
  {
    DataSetIdentifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
  },
  { description: 'A column of a data set.' },
)

export const ParameterSelectableValuesSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([ParameterSelectableValueListSchema, t.Unknown()])),
    LinkToDataSetColumn: t.Optional(t.Intersect([ColumnIdentifierSchema, t.Unknown()])),
  },
  { description: 'A list of selectable values that are used in a control.' },
)

export const CascadingControlSourceSchema = t.Object(
  {
    SourceSheetControlId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ColumnToMatch: t.Optional(t.Intersect([ColumnIdentifierSchema, t.Unknown()])),
  },
  {
    description:
      'The source controls that are used in a <code>CascadingControlConfiguration</code>.',
  },
)

export const CascadingControlSourceListSchema = t.Array(CascadingControlSourceSchema, {
  maxItems: 200,
})

export const CascadingControlConfigurationSchema = t.Object(
  { SourceControls: t.Optional(t.Intersect([CascadingControlSourceListSchema, t.Unknown()])) },
  {
    description:
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
  },
)

export const ParameterListControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([ListControlDisplayOptionsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SheetControlListTypeSchema, t.Unknown()])),
    SelectableValues: t.Optional(t.Intersect([ParameterSelectableValuesSchema, t.Unknown()])),
    CascadingControlConfiguration: t.Optional(
      t.Intersect([CascadingControlConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
  },
)

export const DropDownControlDisplayOptionsSchema = t.Object(
  {
    SelectAllOptions: t.Optional(t.Intersect([ListControlSelectAllOptionsSchema, t.Unknown()])),
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const ParameterDropDownControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([DropDownControlDisplayOptionsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SheetControlListTypeSchema, t.Unknown()])),
    SelectableValues: t.Optional(t.Intersect([ParameterSelectableValuesSchema, t.Unknown()])),
    CascadingControlConfiguration: t.Optional(
      t.Intersect([CascadingControlConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  },
)

export const TextControlPlaceholderOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The configuration of the placeholder options in a text control.' },
)

export const TextFieldControlDisplayOptionsSchema = t.Object(
  {
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    PlaceholderOptions: t.Optional(t.Intersect([TextControlPlaceholderOptionsSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const ParameterTextFieldControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([TextFieldControlDisplayOptionsSchema, t.Unknown()])),
  },
  { description: 'A control to display a text box that is used to enter a single entry.' },
)

export const TextAreaControlDelimiterSchema = t.String({ minLength: 1, maxLength: 2048 })

export const TextAreaControlDisplayOptionsSchema = t.Object(
  {
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    PlaceholderOptions: t.Optional(t.Intersect([TextControlPlaceholderOptionsSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const ParameterTextAreaControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    Delimiter: t.Optional(t.Intersect([TextAreaControlDelimiterSchema, t.Unknown()])),
    DisplayOptions: t.Optional(t.Intersect([TextAreaControlDisplayOptionsSchema, t.Unknown()])),
  },
  { description: 'A control to display a text box that is used to enter multiple entries.' },
)

export const SliderControlDisplayOptionsSchema = t.Object(
  { TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])) },
  { description: 'The display options of a control.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const ParameterSliderControlSchema = t.Object(
  {
    ParameterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([SliderControlDisplayOptionsSchema, t.Unknown()])),
    MaximumValue: t.Intersect([DoubleSchema, t.Unknown()]),
    MinimumValue: t.Intersect([DoubleSchema, t.Unknown()]),
    StepSize: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  },
)

export const ParameterControlSchema = t.Object(
  {
    DateTimePicker: t.Optional(t.Intersect([ParameterDateTimePickerControlSchema, t.Unknown()])),
    List: t.Optional(t.Intersect([ParameterListControlSchema, t.Unknown()])),
    Dropdown: t.Optional(t.Intersect([ParameterDropDownControlSchema, t.Unknown()])),
    TextField: t.Optional(t.Intersect([ParameterTextFieldControlSchema, t.Unknown()])),
    TextArea: t.Optional(t.Intersect([ParameterTextAreaControlSchema, t.Unknown()])),
    Slider: t.Optional(t.Intersect([ParameterSliderControlSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ParameterControlListSchema = t.Array(ParameterControlSchema, { maxItems: 200 })

export const SheetControlDateTimePickerTypeSchema = t.UnionEnum(['SINGLE_VALUED', 'DATE_RANGE'], {
  default: undefined,
})

export const FilterDateTimePickerControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(
      t.Intersect([DateTimePickerControlDisplayOptionsSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([SheetControlDateTimePickerTypeSchema, t.Unknown()])),
  },
  { description: 'A control from a date filter that is used to specify date and time.' },
)

export const FilterSelectableValuesSchema = t.Object(
  { Values: t.Optional(t.Intersect([ParameterSelectableValueListSchema, t.Unknown()])) },
  { description: 'A list of selectable values that are used in a control.' },
)

export const FilterListControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([ListControlDisplayOptionsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SheetControlListTypeSchema, t.Unknown()])),
    SelectableValues: t.Optional(t.Intersect([FilterSelectableValuesSchema, t.Unknown()])),
    CascadingControlConfiguration: t.Optional(
      t.Intersect([CascadingControlConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
  },
)

export const FilterDropDownControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([DropDownControlDisplayOptionsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SheetControlListTypeSchema, t.Unknown()])),
    SelectableValues: t.Optional(t.Intersect([FilterSelectableValuesSchema, t.Unknown()])),
    CascadingControlConfiguration: t.Optional(
      t.Intersect([CascadingControlConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  },
)

export const FilterTextFieldControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([TextFieldControlDisplayOptionsSchema, t.Unknown()])),
  },
  { description: 'A control to display a text box that is used to enter a single entry.' },
)

export const FilterTextAreaControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Delimiter: t.Optional(t.Intersect([TextAreaControlDelimiterSchema, t.Unknown()])),
    DisplayOptions: t.Optional(t.Intersect([TextAreaControlDisplayOptionsSchema, t.Unknown()])),
  },
  { description: 'A control to display a text box that is used to enter multiple entries.' },
)

export const SheetControlSliderTypeSchema = t.UnionEnum(['SINGLE_POINT', 'RANGE'], {
  default: undefined,
})

export const FilterSliderControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(t.Intersect([SliderControlDisplayOptionsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SheetControlSliderTypeSchema, t.Unknown()])),
    MaximumValue: t.Intersect([DoubleSchema, t.Unknown()]),
    MinimumValue: t.Intersect([DoubleSchema, t.Unknown()]),
    StepSize: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  },
)

export const RelativeDateTimeControlDisplayOptionsSchema = t.Object(
  {
    TitleOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    DateTimeFormat: t.Optional(t.Intersect([DateTimeFormatSchema, t.Unknown()])),
  },
  { description: 'The display options of a control.' },
)

export const FilterRelativeDateTimeControlSchema = t.Object(
  {
    FilterControlId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Intersect([SheetControlTitleSchema, t.Unknown()]),
    SourceFilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DisplayOptions: t.Optional(
      t.Intersect([RelativeDateTimeControlDisplayOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'A control from a date filter that is used to specify the relative date.' },
)

export const FilterControlSchema = t.Object(
  {
    DateTimePicker: t.Optional(t.Intersect([FilterDateTimePickerControlSchema, t.Unknown()])),
    List: t.Optional(t.Intersect([FilterListControlSchema, t.Unknown()])),
    Dropdown: t.Optional(t.Intersect([FilterDropDownControlSchema, t.Unknown()])),
    TextField: t.Optional(t.Intersect([FilterTextFieldControlSchema, t.Unknown()])),
    TextArea: t.Optional(t.Intersect([FilterTextAreaControlSchema, t.Unknown()])),
    Slider: t.Optional(t.Intersect([FilterSliderControlSchema, t.Unknown()])),
    RelativeDateTime: t.Optional(t.Intersect([FilterRelativeDateTimeControlSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FilterControlListSchema = t.Array(FilterControlSchema, { maxItems: 200 })

export const ShortPlainTextSchema = t.String({ minLength: 1, maxLength: 512 })

export const ShortRichTextSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ShortFormatTextSchema = t.Object(
  {
    PlainText: t.Optional(t.Intersect([ShortPlainTextSchema, t.Unknown()])),
    RichText: t.Optional(t.Intersect([ShortRichTextSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const VisualTitleLabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    FormatText: t.Optional(t.Intersect([ShortFormatTextSchema, t.Unknown()])),
  },
  { description: 'The title label options for a visual.' },
)

export const LongPlainTextSchema = t.String({ minLength: 1, maxLength: 1024 })

export const LongRichTextSchema = t.String({ minLength: 1, maxLength: 2048 })

export const LongFormatTextSchema = t.Object(
  {
    PlainText: t.Optional(t.Intersect([LongPlainTextSchema, t.Unknown()])),
    RichText: t.Optional(t.Intersect([LongRichTextSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const VisualSubtitleLabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    FormatText: t.Optional(t.Intersect([LongFormatTextSchema, t.Unknown()])),
  },
  { description: 'The subtitle label options for a visual.' },
)

export const FieldIdSchema = t.String({ minLength: 1, maxLength: 512 })

export const HierarchyIdSchema = t.String({ minLength: 1, maxLength: 512 })

export const PrefixSchema = t.String({ minLength: 1, maxLength: 128 })

export const SuffixSchema = t.String({ minLength: 1, maxLength: 128 })

export const NumericSeparatorSymbolSchema = t.UnionEnum(['COMMA', 'DOT', 'SPACE'], {
  default: undefined,
})

export const ThousandSeparatorOptionsSchema = t.Object(
  {
    Symbol: t.Optional(t.Intersect([NumericSeparatorSymbolSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The options that determine the thousands separator configuration.' },
)

export const NumericSeparatorConfigurationSchema = t.Object(
  {
    DecimalSeparator: t.Optional(t.Intersect([NumericSeparatorSymbolSchema, t.Unknown()])),
    ThousandsSeparator: t.Optional(t.Intersect([ThousandSeparatorOptionsSchema, t.Unknown()])),
  },
  { description: 'The options that determine the numeric separator configuration.' },
)

export const DecimalPlacesSchema = t.Integer({ minimum: 0, maximum: 20 })

export const DecimalPlacesConfigurationSchema = t.Object(
  { DecimalPlaces: t.Intersect([DecimalPlacesSchema, t.Unknown()]) },
  { description: 'The option that determines the decimal places configuration.' },
)

export const NumberScaleSchema = t.UnionEnum(
  ['NONE', 'AUTO', 'THOUSANDS', 'MILLIONS', 'BILLIONS', 'TRILLIONS'],
  { default: undefined },
)

export const NegativeValueDisplayModeSchema = t.UnionEnum(['POSITIVE', 'NEGATIVE'], {
  default: undefined,
})

export const NegativeValueConfigurationSchema = t.Object(
  { DisplayMode: t.Intersect([NegativeValueDisplayModeSchema, t.Unknown()]) },
  { description: 'The options that determine the negative value configuration.' },
)

export const NullStringSchema = t.String({ minLength: 1, maxLength: 128 })

export const NullValueFormatConfigurationSchema = t.Object(
  { NullString: t.Intersect([NullStringSchema, t.Unknown()]) },
  { description: 'The options that determine the null value format configuration.' },
)

export const NumberDisplayFormatConfigurationSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Suffix: t.Optional(t.Intersect([SuffixSchema, t.Unknown()])),
    SeparatorConfiguration: t.Optional(
      t.Intersect([NumericSeparatorConfigurationSchema, t.Unknown()]),
    ),
    DecimalPlacesConfiguration: t.Optional(
      t.Intersect([DecimalPlacesConfigurationSchema, t.Unknown()]),
    ),
    NumberScale: t.Optional(t.Intersect([NumberScaleSchema, t.Unknown()])),
    NegativeValueConfiguration: t.Optional(
      t.Intersect([NegativeValueConfigurationSchema, t.Unknown()]),
    ),
    NullValueFormatConfiguration: t.Optional(
      t.Intersect([NullValueFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The options that determine the number display format configuration.' },
)

export const CurrencyCodeSchema = t.String({ pattern: '[A-Z]{3}' })

export const CurrencyDisplayFormatConfigurationSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Suffix: t.Optional(t.Intersect([SuffixSchema, t.Unknown()])),
    SeparatorConfiguration: t.Optional(
      t.Intersect([NumericSeparatorConfigurationSchema, t.Unknown()]),
    ),
    Symbol: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    DecimalPlacesConfiguration: t.Optional(
      t.Intersect([DecimalPlacesConfigurationSchema, t.Unknown()]),
    ),
    NumberScale: t.Optional(t.Intersect([NumberScaleSchema, t.Unknown()])),
    NegativeValueConfiguration: t.Optional(
      t.Intersect([NegativeValueConfigurationSchema, t.Unknown()]),
    ),
    NullValueFormatConfiguration: t.Optional(
      t.Intersect([NullValueFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The options that determine the currency display format configuration.' },
)

export const PercentageDisplayFormatConfigurationSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Suffix: t.Optional(t.Intersect([SuffixSchema, t.Unknown()])),
    SeparatorConfiguration: t.Optional(
      t.Intersect([NumericSeparatorConfigurationSchema, t.Unknown()]),
    ),
    DecimalPlacesConfiguration: t.Optional(
      t.Intersect([DecimalPlacesConfigurationSchema, t.Unknown()]),
    ),
    NegativeValueConfiguration: t.Optional(
      t.Intersect([NegativeValueConfigurationSchema, t.Unknown()]),
    ),
    NullValueFormatConfiguration: t.Optional(
      t.Intersect([NullValueFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The options that determine the percentage display format configuration.' },
)

export const NumericFormatConfigurationSchema = t.Object(
  {
    NumberDisplayFormatConfiguration: t.Optional(
      t.Intersect([NumberDisplayFormatConfigurationSchema, t.Unknown()]),
    ),
    CurrencyDisplayFormatConfiguration: t.Optional(
      t.Intersect([CurrencyDisplayFormatConfigurationSchema, t.Unknown()]),
    ),
    PercentageDisplayFormatConfiguration: t.Optional(
      t.Intersect([PercentageDisplayFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const NumberFormatConfigurationSchema = t.Object(
  { FormatConfiguration: t.Optional(t.Intersect([NumericFormatConfigurationSchema, t.Unknown()])) },
  { description: 'Formatting configuration for number fields.' },
)

export const NumericalDimensionFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    HierarchyId: t.Optional(t.Intersect([HierarchyIdSchema, t.Unknown()])),
    FormatConfiguration: t.Optional(t.Intersect([NumberFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The dimension type field with numerical type columns.' },
)

export const StringFormatConfigurationSchema = t.Object(
  {
    NullValueFormatConfiguration: t.Optional(
      t.Intersect([NullValueFormatConfigurationSchema, t.Unknown()]),
    ),
    NumericFormatConfiguration: t.Optional(
      t.Intersect([NumericFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Formatting configuration for string fields.' },
)

export const CategoricalDimensionFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    HierarchyId: t.Optional(t.Intersect([HierarchyIdSchema, t.Unknown()])),
    FormatConfiguration: t.Optional(t.Intersect([StringFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The dimension type field with categorical type columns..' },
)

export const TimeGranularitySchema = t.UnionEnum(
  ['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE', 'SECOND', 'MILLISECOND'],
  { default: undefined },
)

export const DateTimeFormatConfigurationSchema = t.Object(
  {
    DateTimeFormat: t.Optional(t.Intersect([DateTimeFormatSchema, t.Unknown()])),
    NullValueFormatConfiguration: t.Optional(
      t.Intersect([NullValueFormatConfigurationSchema, t.Unknown()]),
    ),
    NumericFormatConfiguration: t.Optional(
      t.Intersect([NumericFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Formatting configuration for <code>DateTime</code> fields.' },
)

export const DateDimensionFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    DateGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
    HierarchyId: t.Optional(t.Intersect([HierarchyIdSchema, t.Unknown()])),
    FormatConfiguration: t.Optional(t.Intersect([DateTimeFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The dimension type field with date type columns.' },
)

export const DimensionFieldSchema = t.Object(
  {
    NumericalDimensionField: t.Optional(t.Intersect([NumericalDimensionFieldSchema, t.Unknown()])),
    CategoricalDimensionField: t.Optional(
      t.Intersect([CategoricalDimensionFieldSchema, t.Unknown()]),
    ),
    DateDimensionField: t.Optional(t.Intersect([DateDimensionFieldSchema, t.Unknown()])),
  },
  { description: 'The dimension type field.' },
)

export const DimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 200 })

export const SimpleNumericalAggregationFunctionSchema = t.UnionEnum(
  [
    'SUM',
    'AVERAGE',
    'MIN',
    'MAX',
    'COUNT',
    'DISTINCT_COUNT',
    'VAR',
    'VARP',
    'STDEV',
    'STDEVP',
    'MEDIAN',
  ],
  { default: undefined },
)

export const PercentileValueSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const PercentileAggregationSchema = t.Object(
  { PercentileValue: t.Optional(t.Intersect([PercentileValueSchema, t.Unknown()])) },
  { description: 'An aggregation based on the percentile of values in a dimension or measure.' },
)

export const NumericalAggregationFunctionSchema = t.Object(
  {
    SimpleNumericalAggregation: t.Optional(
      t.Intersect([SimpleNumericalAggregationFunctionSchema, t.Unknown()]),
    ),
    PercentileAggregation: t.Optional(t.Intersect([PercentileAggregationSchema, t.Unknown()])),
  },
  { description: 'Aggregation for numerical values.' },
)

export const NumericalMeasureFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    AggregationFunction: t.Optional(t.Intersect([NumericalAggregationFunctionSchema, t.Unknown()])),
    FormatConfiguration: t.Optional(t.Intersect([NumberFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The measure type field with numerical type columns.' },
)

export const CategoricalAggregationFunctionSchema = t.UnionEnum(['COUNT', 'DISTINCT_COUNT'], {
  default: undefined,
})

export const CategoricalMeasureFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    AggregationFunction: t.Optional(
      t.Intersect([CategoricalAggregationFunctionSchema, t.Unknown()]),
    ),
    FormatConfiguration: t.Optional(t.Intersect([StringFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The measure type field with categorical type columns.' },
)

export const DateAggregationFunctionSchema = t.UnionEnum(
  ['COUNT', 'DISTINCT_COUNT', 'MIN', 'MAX'],
  { default: undefined },
)

export const DateMeasureFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    AggregationFunction: t.Optional(t.Intersect([DateAggregationFunctionSchema, t.Unknown()])),
    FormatConfiguration: t.Optional(t.Intersect([DateTimeFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The measure type field with date type columns.' },
)

export const ExpressionSchema = t.String({ minLength: 1, maxLength: 4096 })

export const CalculatedMeasureFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { description: 'The table calculation measure field for pivot tables.' },
)

export const MeasureFieldSchema = t.Object(
  {
    NumericalMeasureField: t.Optional(t.Intersect([NumericalMeasureFieldSchema, t.Unknown()])),
    CategoricalMeasureField: t.Optional(t.Intersect([CategoricalMeasureFieldSchema, t.Unknown()])),
    DateMeasureField: t.Optional(t.Intersect([DateMeasureFieldSchema, t.Unknown()])),
    CalculatedMeasureField: t.Optional(t.Intersect([CalculatedMeasureFieldSchema, t.Unknown()])),
  },
  { description: 'The measure (metric) type field.' },
)

export const MeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 200 })

export const TableAggregatedFieldWellsSchema = t.Object(
  {
    GroupBy: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well for the table.' },
)

export const FormatConfigurationSchema = t.Object(
  {
    StringFormatConfiguration: t.Optional(
      t.Intersect([StringFormatConfigurationSchema, t.Unknown()]),
    ),
    NumberFormatConfiguration: t.Optional(
      t.Intersect([NumberFormatConfigurationSchema, t.Unknown()]),
    ),
    DateTimeFormatConfiguration: t.Optional(
      t.Intersect([DateTimeFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The formatting configuration for all types of field.' },
)

export const UnaggregatedFieldSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    FormatConfiguration: t.Optional(t.Intersect([FormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The unaggregated field for a table.' },
)

export const UnaggregatedFieldListSchema = t.Array(UnaggregatedFieldSchema, { maxItems: 200 })

export const TableUnaggregatedFieldWellsSchema = t.Object(
  { Values: t.Optional(t.Intersect([UnaggregatedFieldListSchema, t.Unknown()])) },
  { description: 'The unaggregated field well for the table.' },
)

export const TableFieldWellsSchema = t.Object(
  {
    TableAggregatedFieldWells: t.Optional(
      t.Intersect([TableAggregatedFieldWellsSchema, t.Unknown()]),
    ),
    TableUnaggregatedFieldWells: t.Optional(
      t.Intersect([TableUnaggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const SortDirectionSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const FieldSortSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Direction: t.Intersect([SortDirectionSchema, t.Unknown()]),
  },
  { description: 'The sort configuration for a field in a field well.' },
)

export const AggregationFunctionSchema = t.Object(
  {
    NumericalAggregationFunction: t.Optional(
      t.Intersect([NumericalAggregationFunctionSchema, t.Unknown()]),
    ),
    CategoricalAggregationFunction: t.Optional(
      t.Intersect([CategoricalAggregationFunctionSchema, t.Unknown()]),
    ),
    DateAggregationFunction: t.Optional(t.Intersect([DateAggregationFunctionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ColumnSortSchema = t.Object(
  {
    SortBy: ColumnIdentifierSchema,
    Direction: t.Intersect([SortDirectionSchema, t.Unknown()]),
    AggregationFunction: t.Optional(t.Intersect([AggregationFunctionSchema, t.Unknown()])),
  },
  { description: 'The sort configuration for a column that is not used in a field well.' },
)

export const FieldSortOptionsSchema = t.Object(
  {
    FieldSort: t.Optional(t.Intersect([FieldSortSchema, t.Unknown()])),
    ColumnSort: t.Optional(t.Intersect([ColumnSortSchema, t.Unknown()])),
  },
  { description: 'The field sort options in a chart configuration.' },
)

export const RowSortListSchema = t.Array(FieldSortOptionsSchema, { maxItems: 100 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const PageNumberSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PaginationConfigurationSchema = t.Object(
  {
    PageSize: t.Intersect([LongSchema, t.Unknown()]),
    PageNumber: t.Intersect([PageNumberSchema, t.Unknown()]),
  },
  { description: 'The pagination configuration for a table visual or boxplot.' },
)

export const TableSortConfigurationSchema = t.Object(
  {
    RowSort: t.Optional(t.Intersect([RowSortListSchema, t.Unknown()])),
    PaginationConfiguration: t.Optional(t.Intersect([PaginationConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration for a <code>TableVisual</code>.' },
)

export const TableOrientationSchema = t.UnionEnum(['VERTICAL', 'HORIZONTAL'], {
  default: undefined,
})

export const TextWrapSchema = t.UnionEnum(['NONE', 'WRAP'], { default: undefined })

export const HorizontalTextAlignmentSchema = t.UnionEnum(['LEFT', 'CENTER', 'RIGHT', 'AUTO'], {
  default: undefined,
})

export const VerticalTextAlignmentSchema = t.UnionEnum(['TOP', 'MIDDLE', 'BOTTOM'], {
  default: undefined,
})

export const TableFieldHeightSchema = t.Integer({ minimum: 8, maximum: 500 })

export const TableBorderThicknessSchema = t.Integer({ minimum: 1, maximum: 4 })

export const TableBorderStyleSchema = t.UnionEnum(['NONE', 'SOLID'], { default: undefined })

export const TableBorderOptionsSchema = t.Object(
  {
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Thickness: t.Optional(t.Intersect([TableBorderThicknessSchema, t.Unknown()])),
    Style: t.Optional(t.Intersect([TableBorderStyleSchema, t.Unknown()])),
  },
  { description: 'The border options for a table border.' },
)

export const TableSideBorderOptionsSchema = t.Object(
  {
    InnerVertical: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    InnerHorizontal: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    Left: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    Right: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    Top: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    Bottom: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
  },
  { description: 'The side border options for a table.' },
)

export const GlobalTableBorderOptionsSchema = t.Object(
  {
    UniformBorder: t.Optional(t.Intersect([TableBorderOptionsSchema, t.Unknown()])),
    SideSpecificBorder: t.Optional(t.Intersect([TableSideBorderOptionsSchema, t.Unknown()])),
  },
  { description: 'Determines the border options for a table visual.' },
)

export const TableCellStyleSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    FontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    TextWrap: t.Optional(t.Intersect([TextWrapSchema, t.Unknown()])),
    HorizontalTextAlignment: t.Optional(t.Intersect([HorizontalTextAlignmentSchema, t.Unknown()])),
    VerticalTextAlignment: t.Optional(t.Intersect([VerticalTextAlignmentSchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([TableFieldHeightSchema, t.Unknown()])),
    Border: t.Optional(t.Intersect([GlobalTableBorderOptionsSchema, t.Unknown()])),
  },
  { description: 'The table cell style for a cell in pivot table or table visual.' },
)

export const WidgetStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const RowAlternateColorListSchema = t.Array(HexColorSchema, { maxItems: 1 })

export const RowAlternateColorOptionsSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([WidgetStatusSchema, t.Unknown()])),
    RowAlternateColors: t.Optional(t.Intersect([RowAlternateColorListSchema, t.Unknown()])),
  },
  { description: 'Determines the row alternate color options.' },
)

export const TableOptionsSchema = t.Object(
  {
    Orientation: t.Optional(t.Intersect([TableOrientationSchema, t.Unknown()])),
    HeaderStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    CellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    RowAlternateColorOptions: t.Optional(
      t.Intersect([RowAlternateColorOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'The table options for a table visual.' },
)

export const TableTotalsPlacementSchema = t.UnionEnum(['START', 'END'], { default: undefined })

export const TableTotalsScrollStatusSchema = t.UnionEnum(['PINNED', 'SCROLLED'], {
  default: undefined,
})

export const TotalOptionsSchema = t.Object(
  {
    TotalsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([TableTotalsPlacementSchema, t.Unknown()])),
    ScrollStatus: t.Optional(t.Intersect([TableTotalsScrollStatusSchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
  },
  { description: 'The total options for a table visual.' },
)

export const PixelLengthSchema = t.String({
  description: 'String based length that is composed of value and unit in px',
})

export const CustomLabelSchema = t.String({ minLength: 1, maxLength: 2048 })

export const URLTargetConfigurationSchema = t.UnionEnum(['NEW_TAB', 'NEW_WINDOW', 'SAME_TAB'], {
  default: undefined,
})

export const TableFieldCustomTextContentSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FontConfiguration: t.Intersect([FontConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'The custom text content (value, font configuration) for the table link content configuration.',
  },
)

export const TableFieldIconSetTypeSchema = t.Literal('LINK')

export const TableFieldCustomIconContentSchema = t.Object(
  { Icon: t.Optional(t.Intersect([TableFieldIconSetTypeSchema, t.Unknown()])) },
  { description: 'The custom icon content for the table link content configuration.' },
)

export const TableFieldLinkContentConfigurationSchema = t.Object(
  {
    CustomTextContent: t.Optional(t.Intersect([TableFieldCustomTextContentSchema, t.Unknown()])),
    CustomIconContent: t.Optional(t.Intersect([TableFieldCustomIconContentSchema, t.Unknown()])),
  },
  { description: 'The URL content (text, icon) for the table link configuration.' },
)

export const TableFieldLinkConfigurationSchema = t.Object(
  {
    Target: t.Intersect([URLTargetConfigurationSchema, t.Unknown()]),
    Content: t.Intersect([TableFieldLinkContentConfigurationSchema, t.Unknown()]),
  },
  { description: 'The link configuration of a table field URL.' },
)

export const TableCellImageScalingConfigurationSchema = t.UnionEnum(
  ['FIT_TO_CELL_HEIGHT', 'FIT_TO_CELL_WIDTH', 'DO_NOT_SCALE'],
  { default: undefined },
)

export const TableCellImageSizingConfigurationSchema = t.Object(
  {
    TableCellImageScalingConfiguration: t.Optional(
      t.Intersect([TableCellImageScalingConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The sizing options for the table image configuration.' },
)

export const TableFieldImageConfigurationSchema = t.Object(
  {
    SizingOptions: t.Optional(t.Intersect([TableCellImageSizingConfigurationSchema, t.Unknown()])),
  },
  { description: 'The image configuration of a table field URL.' },
)

export const TableFieldURLConfigurationSchema = t.Object(
  {
    LinkConfiguration: t.Optional(t.Intersect([TableFieldLinkConfigurationSchema, t.Unknown()])),
    ImageConfiguration: t.Optional(t.Intersect([TableFieldImageConfigurationSchema, t.Unknown()])),
  },
  { description: 'The URL configuration for a table field.' },
)

export const TableFieldOptionSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Width: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([CustomLabelSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    URLStyling: t.Optional(t.Intersect([TableFieldURLConfigurationSchema, t.Unknown()])),
  },
  { description: 'The options for a table field.' },
)

export const TableFieldOptionListSchema = t.Array(TableFieldOptionSchema, { maxItems: 100 })

export const FieldOrderListSchema = t.Array(FieldIdSchema, { maxItems: 100 })

export const TableFieldOptionsSchema = t.Object(
  {
    SelectedFieldOptions: t.Optional(t.Intersect([TableFieldOptionListSchema, t.Unknown()])),
    Order: t.Optional(t.Intersect([FieldOrderListSchema, t.Unknown()])),
  },
  { description: 'The field options for a table visual.' },
)

export const TablePaginatedReportOptionsSchema = t.Object(
  {
    VerticalOverflowVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    OverflowColumnHeaderVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The paginated report options for a table visual.' },
)

export const DataBarsOptionsSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    PositiveColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    NegativeColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  { description: 'The options for data bars.' },
)

export const TableInlineVisualizationSchema = t.Object(
  { DataBars: t.Optional(t.Intersect([DataBarsOptionsSchema, t.Unknown()])) },
  { description: 'The inline visualization of a specific type to display within a chart.' },
)

export const TableInlineVisualizationListSchema = t.Array(TableInlineVisualizationSchema, {
  maxItems: 200,
})

export const TableConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([TableFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([TableSortConfigurationSchema, t.Unknown()])),
    TableOptions: t.Optional(t.Intersect([TableOptionsSchema, t.Unknown()])),
    TotalOptions: t.Optional(t.Intersect([TotalOptionsSchema, t.Unknown()])),
    FieldOptions: t.Optional(t.Intersect([TableFieldOptionsSchema, t.Unknown()])),
    PaginatedReportOptions: t.Optional(
      t.Intersect([TablePaginatedReportOptionsSchema, t.Unknown()]),
    ),
    TableInlineVisualizations: t.Optional(
      t.Intersect([TableInlineVisualizationListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for a <code>TableVisual</code>.' },
)

export const ConditionalFormattingSolidColorSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  { description: 'Formatting configuration for solid color.' },
)

export const GradientStopSchema = t.Object(
  {
    GradientOffset: t.Intersect([DoubleSchema, t.Unknown()]),
    DataValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  { description: 'Determines the gradient stop configuration.' },
)

export const GradientStopListSchema = t.Array(GradientStopSchema, { maxItems: 100 })

export const GradientColorSchema = t.Object(
  { Stops: t.Optional(t.Intersect([GradientStopListSchema, t.Unknown()])) },
  { description: 'Determines the gradient color settings.' },
)

export const ConditionalFormattingGradientColorSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    Color: t.Intersect([GradientColorSchema, t.Unknown()]),
  },
  { description: 'Formatting configuration for gradient color.' },
)

export const ConditionalFormattingColorSchema = t.Object(
  {
    Solid: t.Optional(t.Intersect([ConditionalFormattingSolidColorSchema, t.Unknown()])),
    Gradient: t.Optional(t.Intersect([ConditionalFormattingGradientColorSchema, t.Unknown()])),
  },
  { description: 'The formatting configuration for the color.' },
)

export const ConditionalFormattingIconSetTypeSchema = t.UnionEnum(
  [
    'PLUS_MINUS',
    'CHECK_X',
    'THREE_COLOR_ARROW',
    'THREE_GRAY_ARROW',
    'CARET_UP_MINUS_DOWN',
    'THREE_SHAPE',
    'THREE_CIRCLE',
    'FLAGS',
    'BARS',
    'FOUR_COLOR_ARROW',
    'FOUR_GRAY_ARROW',
  ],
  { default: undefined },
)

export const ConditionalFormattingIconSetSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    IconSetType: t.Optional(t.Intersect([ConditionalFormattingIconSetTypeSchema, t.Unknown()])),
  },
  { description: 'Formatting configuration for icon set.' },
)

export const IconSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const UnicodeIconSchema = t.String({ pattern: '^[^\\u0000-\\u00FF]$' })

export const ConditionalFormattingCustomIconOptionsSchema = t.Object(
  {
    Icon: t.Optional(t.Intersect([IconSchema, t.Unknown()])),
    UnicodeIcon: t.Optional(t.Intersect([UnicodeIconSchema, t.Unknown()])),
  },
  { description: 'Custom icon options for an icon set.' },
)

export const ConditionalFormattingIconDisplayOptionSchema = t.Literal('ICON_ONLY')

export const ConditionalFormattingIconDisplayConfigurationSchema = t.Object(
  {
    IconDisplayOption: t.Optional(
      t.Intersect([ConditionalFormattingIconDisplayOptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Determines the icon display configuration.' },
)

export const ConditionalFormattingCustomIconConditionSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    IconOptions: t.Intersect([ConditionalFormattingCustomIconOptionsSchema, t.Unknown()]),
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    DisplayConfiguration: t.Optional(
      t.Intersect([ConditionalFormattingIconDisplayConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Determines the custom condition for an icon set.' },
)

export const ConditionalFormattingIconSchema = t.Object(
  {
    IconSet: t.Optional(t.Intersect([ConditionalFormattingIconSetSchema, t.Unknown()])),
    CustomCondition: t.Optional(
      t.Intersect([ConditionalFormattingCustomIconConditionSchema, t.Unknown()]),
    ),
  },
  { description: 'The formatting configuration for the icon.' },
)

export const TextConditionalFormatSchema = t.Object(
  {
    BackgroundColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
    TextColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
    Icon: t.Optional(t.Intersect([ConditionalFormattingIconSchema, t.Unknown()])),
  },
  { description: 'The conditional formatting for the text.' },
)

export const TableCellConditionalFormattingSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    TextFormat: t.Optional(t.Intersect([TextConditionalFormatSchema, t.Unknown()])),
  },
  { description: 'The cell conditional formatting option for a table.' },
)

export const TableRowConditionalFormattingSchema = t.Object(
  {
    BackgroundColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
    TextColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
  },
  { description: 'The conditional formatting of a table row.' },
)

export const TableConditionalFormattingOptionSchema = t.Object(
  {
    Cell: t.Optional(t.Intersect([TableCellConditionalFormattingSchema, t.Unknown()])),
    Row: t.Optional(t.Intersect([TableRowConditionalFormattingSchema, t.Unknown()])),
  },
  { description: 'Conditional formatting options for a <code>PivotTableVisual</code>.' },
)

export const TableConditionalFormattingOptionListSchema = t.Array(
  TableConditionalFormattingOptionSchema,
  { maxItems: 100 },
)

export const TableConditionalFormattingSchema = t.Object(
  {
    ConditionalFormattingOptions: t.Optional(
      t.Intersect([TableConditionalFormattingOptionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The conditional formatting for a <code>PivotTableVisual</code>.' },
)

export const VisualCustomActionNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const VisualCustomActionTriggerSchema = t.UnionEnum(
  ['DATA_POINT_CLICK', 'DATA_POINT_MENU'],
  { default: undefined },
)

export const SelectedFieldListSchema = t.Array(FieldIdSchema, { minItems: 1, maxItems: 20 })

export const SelectedFieldOptionsSchema = t.Literal('ALL_FIELDS')

export const FilterOperationSelectedFieldsConfigurationSchema = t.Object(
  {
    SelectedFields: t.Optional(t.Intersect([SelectedFieldListSchema, t.Unknown()])),
    SelectedFieldOptions: t.Optional(t.Intersect([SelectedFieldOptionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const TargetVisualListSchema = t.Array(ShortRestrictiveResourceIdSchema, {
  minItems: 1,
  maxItems: 30,
})

export const TargetVisualOptionsSchema = t.Literal('ALL_VISUALS')

export const SameSheetTargetVisualConfigurationSchema = t.Object(
  {
    TargetVisuals: t.Optional(t.Intersect([TargetVisualListSchema, t.Unknown()])),
    TargetVisualOptions: t.Optional(t.Intersect([TargetVisualOptionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FilterOperationTargetVisualsConfigurationSchema = t.Object(
  {
    SameSheetTargetVisualConfiguration: t.Optional(
      t.Intersect([SameSheetTargetVisualConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const CustomActionFilterOperationSchema = t.Object(
  {
    SelectedFieldsConfiguration: t.Intersect([
      FilterOperationSelectedFieldsConfigurationSchema,
      t.Unknown(),
    ]),
    TargetVisualsConfiguration: t.Intersect([
      FilterOperationTargetVisualsConfigurationSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'The filter operation that filters data included in a visual or in an entire sheet.',
  },
)

export const LocalNavigationConfigurationSchema = t.Object(
  { TargetSheetId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]) },
  { description: 'The navigation configuration for <code>CustomActionNavigationOperation</code>.' },
)

export const CustomActionNavigationOperationSchema = t.Object(
  {
    LocalNavigationConfiguration: t.Optional(
      t.Intersect([LocalNavigationConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const URLOperationTemplateSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CustomActionURLOperationSchema = t.Object(
  {
    URLTemplate: t.Intersect([URLOperationTemplateSchema, t.Unknown()]),
    URLTarget: t.Intersect([URLTargetConfigurationSchema, t.Unknown()]),
  },
  { description: 'The URL operation that opens a link to another webpage.' },
)

export const BooleanObjectSchema = t.Boolean()

export const SensitiveStringObjectSchema = t.String()

export const StringDefaultValueListSchema = t.Array(SensitiveStringObjectSchema, {
  maxItems: 50000,
})

export const SensitiveLongObjectSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerDefaultValueListSchema = t.Array(SensitiveLongObjectSchema, { maxItems: 50000 })

export const SensitiveDoubleObjectSchema = t.Number({ format: 'double' })

export const DecimalDefaultValueListSchema = t.Array(SensitiveDoubleObjectSchema, {
  maxItems: 50000,
})

export const DateTimeDefaultValueListSchema = t.Array(SensitiveTimestampSchema, { maxItems: 50000 })

export const CustomParameterValuesSchema = t.Object(
  {
    StringValues: t.Optional(t.Intersect([StringDefaultValueListSchema, t.Unknown()])),
    IntegerValues: t.Optional(t.Intersect([IntegerDefaultValueListSchema, t.Unknown()])),
    DecimalValues: t.Optional(t.Intersect([DecimalDefaultValueListSchema, t.Unknown()])),
    DateTimeValues: t.Optional(t.Intersect([DateTimeDefaultValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const CustomValuesConfigurationSchema = t.Object(
  {
    IncludeNullValue: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CustomValues: CustomParameterValuesSchema,
  },
  {
    description:
      'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
  },
)

export const SelectAllValueOptionsSchema = t.Literal('ALL_VALUES')

export const DestinationParameterValueConfigurationSchema = t.Object(
  {
    CustomValuesConfiguration: t.Optional(
      t.Intersect([CustomValuesConfigurationSchema, t.Unknown()]),
    ),
    SelectAllValueOptions: t.Optional(t.Intersect([SelectAllValueOptionsSchema, t.Unknown()])),
    SourceParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceField: t.Optional(t.Intersect([FieldIdSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const SetParameterValueConfigurationSchema = t.Object(
  {
    DestinationParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    Value: DestinationParameterValueConfigurationSchema,
  },
  { description: 'The configuration of adding parameters in action.' },
)

export const SetParameterValueConfigurationListSchema = t.Array(
  SetParameterValueConfigurationSchema,
  { minItems: 1, maxItems: 200 },
)

export const CustomActionSetParametersOperationSchema = t.Object(
  {
    ParameterValueConfigurations: t.Intersect([
      SetParameterValueConfigurationListSchema,
      t.Unknown(),
    ]),
  },
  { description: 'The set parameter operation that sets parameters in custom action.' },
)

export const VisualCustomActionOperationSchema = t.Object(
  {
    FilterOperation: t.Optional(t.Intersect([CustomActionFilterOperationSchema, t.Unknown()])),
    NavigationOperation: t.Optional(
      t.Intersect([CustomActionNavigationOperationSchema, t.Unknown()]),
    ),
    URLOperation: t.Optional(t.Intersect([CustomActionURLOperationSchema, t.Unknown()])),
    SetParametersOperation: t.Optional(
      t.Intersect([CustomActionSetParametersOperationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const VisualCustomActionOperationListSchema = t.Array(VisualCustomActionOperationSchema, {
  minItems: 1,
  maxItems: 2,
})

export const VisualCustomActionSchema = t.Object(
  {
    CustomActionId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([VisualCustomActionNameSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([WidgetStatusSchema, t.Unknown()])),
    Trigger: t.Intersect([VisualCustomActionTriggerSchema, t.Unknown()]),
    ActionOperations: t.Intersect([VisualCustomActionOperationListSchema, t.Unknown()]),
  },
  { description: 'A custom action defined on a visual.' },
)

export const VisualCustomActionListSchema = t.Array(VisualCustomActionSchema, { maxItems: 10 })

export const TableVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([TableConfigurationSchema, t.Unknown()])),
    ConditionalFormatting: t.Optional(t.Intersect([TableConditionalFormattingSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const PivotTableDimensionListSchema = t.Array(DimensionFieldSchema, { maxItems: 40 })

export const PivotMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 40 })

export const PivotTableAggregatedFieldWellsSchema = t.Object(
  {
    Rows: t.Optional(t.Intersect([PivotTableDimensionListSchema, t.Unknown()])),
    Columns: t.Optional(t.Intersect([PivotTableDimensionListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([PivotMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well for the pivot table.' },
)

export const PivotTableFieldWellsSchema = t.Object(
  {
    PivotTableAggregatedFieldWells: t.Optional(
      t.Intersect([PivotTableAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FieldValueSchema = t.String({ maxLength: 2048 })

export const DataPathValueSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    FieldValue: t.Intersect([FieldValueSchema, t.Unknown()]),
  },
  { description: 'The data path that needs to be sorted.' },
)

export const DataPathValueListSchema = t.Array(DataPathValueSchema, { maxItems: 20 })

export const DataPathSortSchema = t.Object(
  {
    Direction: t.Intersect([SortDirectionSchema, t.Unknown()]),
    SortPaths: t.Intersect([DataPathValueListSchema, t.Unknown()]),
  },
  { description: 'Allows data paths to be sorted by a specific data value.' },
)

export const PivotTableSortBySchema = t.Object(
  {
    Field: t.Optional(t.Intersect([FieldSortSchema, t.Unknown()])),
    Column: t.Optional(t.Intersect([ColumnSortSchema, t.Unknown()])),
    DataPath: t.Optional(t.Intersect([DataPathSortSchema, t.Unknown()])),
  },
  { description: 'The sort by field for the field sort options.' },
)

export const PivotFieldSortOptionsSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    SortBy: t.Intersect([PivotTableSortBySchema, t.Unknown()]),
  },
  { description: 'The field sort options for a pivot table sort configuration.' },
)

export const PivotFieldSortOptionsListSchema = t.Array(PivotFieldSortOptionsSchema, {
  maxItems: 200,
})

export const PivotTableSortConfigurationSchema = t.Object(
  { FieldSortOptions: t.Optional(t.Intersect([PivotFieldSortOptionsListSchema, t.Unknown()])) },
  { description: 'The sort configuration for a <code>PivotTableVisual</code>.' },
)

export const PivotTableMetricPlacementSchema = t.UnionEnum(['ROW', 'COLUMN'], {
  default: undefined,
})

export const PivotTableOptionsSchema = t.Object(
  {
    MetricPlacement: t.Optional(t.Intersect([PivotTableMetricPlacementSchema, t.Unknown()])),
    SingleMetricVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    ColumnNamesVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    ToggleButtonsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    ColumnHeaderStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    RowHeaderStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    CellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    RowFieldNamesStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    RowAlternateColorOptions: t.Optional(
      t.Intersect([RowAlternateColorOptionsSchema, t.Unknown()]),
    ),
    CollapsedRowDimensionsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The table options for a pivot table visual.' },
)

export const PivotTableSubtotalLevelSchema = t.UnionEnum(['ALL', 'CUSTOM', 'LAST'], {
  default: undefined,
})

export const PivotTableFieldSubtotalOptionsSchema = t.Object(
  { FieldId: t.Optional(t.Intersect([FieldIdSchema, t.Unknown()])) },
  { description: 'The optional configuration of subtotals cells.' },
)

export const PivotTableFieldSubtotalOptionsListSchema = t.Array(
  PivotTableFieldSubtotalOptionsSchema,
  { maxItems: 100 },
)

export const SubtotalOptionsSchema = t.Object(
  {
    TotalsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FieldLevel: t.Optional(t.Intersect([PivotTableSubtotalLevelSchema, t.Unknown()])),
    FieldLevelOptions: t.Optional(
      t.Intersect([PivotTableFieldSubtotalOptionsListSchema, t.Unknown()]),
    ),
    TotalCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    ValueCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    MetricHeaderCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
  },
  { description: 'The subtotal options.' },
)

export const PivotTotalOptionsSchema = t.Object(
  {
    TotalsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([TableTotalsPlacementSchema, t.Unknown()])),
    ScrollStatus: t.Optional(t.Intersect([TableTotalsScrollStatusSchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    ValueCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
    MetricHeaderCellStyle: t.Optional(t.Intersect([TableCellStyleSchema, t.Unknown()])),
  },
  { description: 'The optional configuration of totals cells in a <code>PivotTableVisual</code>.' },
)

export const PivotTableTotalOptionsSchema = t.Object(
  {
    RowSubtotalOptions: t.Optional(t.Intersect([SubtotalOptionsSchema, t.Unknown()])),
    ColumnSubtotalOptions: t.Optional(t.Intersect([SubtotalOptionsSchema, t.Unknown()])),
    RowTotalOptions: t.Optional(t.Intersect([PivotTotalOptionsSchema, t.Unknown()])),
    ColumnTotalOptions: t.Optional(t.Intersect([PivotTotalOptionsSchema, t.Unknown()])),
  },
  { description: 'The total options for a pivot table visual.' },
)

export const PivotTableFieldOptionSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    CustomLabel: t.Optional(t.Intersect([CustomLabelSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The selected field options for the pivot table field options.' },
)

export const PivotTableFieldOptionListSchema = t.Array(PivotTableFieldOptionSchema, {
  maxItems: 100,
})

export const PivotTableDataPathOptionSchema = t.Object(
  {
    DataPathList: t.Intersect([DataPathValueListSchema, t.Unknown()]),
    Width: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
  },
  { description: 'The data path options for the pivot table field options.' },
)

export const PivotTableDataPathOptionListSchema = t.Array(PivotTableDataPathOptionSchema, {
  maxItems: 100,
})

export const PivotTableFieldOptionsSchema = t.Object(
  {
    SelectedFieldOptions: t.Optional(t.Intersect([PivotTableFieldOptionListSchema, t.Unknown()])),
    DataPathOptions: t.Optional(t.Intersect([PivotTableDataPathOptionListSchema, t.Unknown()])),
  },
  { description: 'The field options for a pivot table visual.' },
)

export const PivotTablePaginatedReportOptionsSchema = t.Object(
  {
    VerticalOverflowVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    OverflowColumnHeaderVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The paginated report options for a pivot table visual.' },
)

export const PivotTableConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([PivotTableFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([PivotTableSortConfigurationSchema, t.Unknown()])),
    TableOptions: t.Optional(t.Intersect([PivotTableOptionsSchema, t.Unknown()])),
    TotalOptions: t.Optional(t.Intersect([PivotTableTotalOptionsSchema, t.Unknown()])),
    FieldOptions: t.Optional(t.Intersect([PivotTableFieldOptionsSchema, t.Unknown()])),
    PaginatedReportOptions: t.Optional(
      t.Intersect([PivotTablePaginatedReportOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for a <code>PivotTableVisual</code>.' },
)

export const PivotTableConditionalFormattingScopeRoleSchema = t.UnionEnum(
  ['FIELD', 'FIELD_TOTAL', 'GRAND_TOTAL'],
  { default: undefined },
)

export const PivotTableConditionalFormattingScopeSchema = t.Object(
  { Role: t.Optional(t.Intersect([PivotTableConditionalFormattingScopeRoleSchema, t.Unknown()])) },
  { description: 'The scope of the cell for conditional formatting.' },
)

export const PivotTableCellConditionalFormattingSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    TextFormat: t.Optional(t.Intersect([TextConditionalFormatSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([PivotTableConditionalFormattingScopeSchema, t.Unknown()])),
  },
  { description: 'The cell conditional formatting option for a pivot table.' },
)

export const PivotTableConditionalFormattingOptionSchema = t.Object(
  { Cell: t.Optional(t.Intersect([PivotTableCellConditionalFormattingSchema, t.Unknown()])) },
  { description: 'Conditional formatting options for a <code>PivotTableVisual</code>.' },
)

export const PivotTableConditionalFormattingOptionListSchema = t.Array(
  PivotTableConditionalFormattingOptionSchema,
  { maxItems: 100 },
)

export const PivotTableConditionalFormattingSchema = t.Object(
  {
    ConditionalFormattingOptions: t.Optional(
      t.Intersect([PivotTableConditionalFormattingOptionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The conditional formatting for a <code>PivotTableVisual</code>.' },
)

export const PivotTableVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([PivotTableConfigurationSchema, t.Unknown()])),
    ConditionalFormatting: t.Optional(
      t.Intersect([PivotTableConditionalFormattingSchema, t.Unknown()]),
    ),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const SmallMultiplesDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const BarChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Colors: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    SmallMultiples: t.Optional(t.Intersect([SmallMultiplesDimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field wells of a bar chart.' },
)

export const BarChartFieldWellsSchema = t.Object(
  {
    BarChartAggregatedFieldWells: t.Optional(
      t.Intersect([BarChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FieldSortOptionsListSchema = t.Array(FieldSortOptionsSchema, { maxItems: 100 })

export const OtherCategoriesSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], { default: undefined })

export const ItemsLimitConfigurationSchema = t.Object(
  {
    ItemsLimit: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    OtherCategories: t.Optional(t.Intersect([OtherCategoriesSchema, t.Unknown()])),
  },
  { description: 'The limit configuration of the visual display for an axis.' },
)

export const BarChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    ColorSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    ColorItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    SmallMultiplesSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    SmallMultiplesLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'sort-configuration-description' },
)

export const BarChartOrientationSchema = t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
  default: undefined,
})

export const BarsArrangementSchema = t.UnionEnum(['CLUSTERED', 'STACKED', 'STACKED_PERCENT'], {
  default: undefined,
})

export const DataPathColorSchema = t.Object(
  {
    Element: t.Intersect([DataPathValueSchema, t.Unknown()]),
    Color: t.Intersect([HexColorSchema, t.Unknown()]),
    TimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
  },
  { description: 'The color map that determines the color options for a particular element.' },
)

export const DataPathColorListSchema = t.Array(DataPathColorSchema, { maxItems: 5000 })

export const VisualPaletteSchema = t.Object(
  {
    ChartColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    ColorMap: t.Optional(t.Intersect([DataPathColorListSchema, t.Unknown()])),
  },
  { description: 'The visual display options for the visual palette.' },
)

export const VisiblePanelRowsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const VisiblePanelColumnsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const PanelTitleOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    FontConfiguration: t.Optional(FontConfigurationSchema),
    HorizontalTextAlignment: t.Optional(t.Intersect([HorizontalTextAlignmentSchema, t.Unknown()])),
  },
  { description: 'The options that determine the title styles for each small multiples panel.' },
)

export const PanelBorderStyleSchema = t.UnionEnum(['SOLID', 'DASHED', 'DOTTED'], {
  default: undefined,
})

export const HexColorWithTransparencySchema = t.String({
  pattern: '^#[A-F0-9]{6}(?:[A-F0-9]{2})?$',
})

export const PanelConfigurationSchema = t.Object(
  {
    Title: t.Optional(t.Intersect([PanelTitleOptionsSchema, t.Unknown()])),
    BorderVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    BorderThickness: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    BorderStyle: t.Optional(t.Intersect([PanelBorderStyleSchema, t.Unknown()])),
    BorderColor: t.Optional(t.Intersect([HexColorWithTransparencySchema, t.Unknown()])),
    GutterVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    GutterSpacing: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    BackgroundVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([HexColorWithTransparencySchema, t.Unknown()])),
  },
  {
    description:
      'A collection of options that configure how each panel displays in a small multiples chart.',
  },
)

export const SmallMultiplesOptionsSchema = t.Object(
  {
    MaxVisibleRows: t.Optional(t.Intersect([VisiblePanelRowsSchema, t.Unknown()])),
    MaxVisibleColumns: t.Optional(t.Intersect([VisiblePanelColumnsSchema, t.Unknown()])),
    PanelConfiguration: t.Optional(t.Intersect([PanelConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      "Options that determine the layout and display options of a chart's small multiples.",
  },
)

export const AxisTickLabelOptionsSchema = t.Object(
  {
    LabelOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    RotationAngle: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The tick label options of an axis.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const AxisLinearScaleSchema = t.Object(
  {
    StepCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StepSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const AxisLogarithmicScaleSchema = t.Object(
  { Base: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])) },
  { description: 'The logarithmic axis scale setup.' },
)

export const AxisScaleSchema = t.Object(
  {
    Linear: t.Optional(t.Intersect([AxisLinearScaleSchema, t.Unknown()])),
    Logarithmic: t.Optional(t.Intersect([AxisLogarithmicScaleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const AxisDisplayMinMaxRangeSchema = t.Object(
  {
    Minimum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Maximum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum setup for an axis display range.' },
)

export const AxisDisplayDataDrivenRangeSchema = t.Object(
  {},
  { description: 'The options that are saved for future extension.' },
)

export const AxisDisplayRangeSchema = t.Object(
  {
    MinMax: t.Optional(t.Intersect([AxisDisplayMinMaxRangeSchema, t.Unknown()])),
    DataDriven: t.Optional(t.Intersect([AxisDisplayDataDrivenRangeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const NumericAxisOptionsSchema = t.Object(
  {
    Scale: t.Optional(t.Intersect([AxisScaleSchema, t.Unknown()])),
    Range: t.Optional(t.Intersect([AxisDisplayRangeSchema, t.Unknown()])),
  },
  { description: 'The options for an axis with a numeric field.' },
)

export const DateAxisOptionsSchema = t.Object(
  { MissingDateVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The options that determine how a date axis is displayed.' },
)

export const AxisDataOptionsSchema = t.Object(
  {
    NumericAxisOptions: t.Optional(t.Intersect([NumericAxisOptionsSchema, t.Unknown()])),
    DateAxisOptions: t.Optional(t.Intersect([DateAxisOptionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const PercentNumberSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const PercentVisibleRangeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([PercentNumberSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([PercentNumberSchema, t.Unknown()])),
  },
  { description: 'The percent range in the visible range.' },
)

export const VisibleRangeOptionsSchema = t.Object(
  { PercentRange: t.Optional(t.Intersect([PercentVisibleRangeSchema, t.Unknown()])) },
  { description: 'The range options for the data zoom scroll bar.' },
)

export const ScrollBarOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    VisibleRange: t.Optional(t.Intersect([VisibleRangeOptionsSchema, t.Unknown()])),
  },
  { description: 'The visual display options for a data zoom scroll bar.' },
)

export const AxisDisplayOptionsSchema = t.Object(
  {
    TickLabelOptions: t.Optional(t.Intersect([AxisTickLabelOptionsSchema, t.Unknown()])),
    AxisLineVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    GridLineVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    DataOptions: t.Optional(t.Intersect([AxisDataOptionsSchema, t.Unknown()])),
    ScrollbarOptions: t.Optional(t.Intersect([ScrollBarOptionsSchema, t.Unknown()])),
    AxisOffset: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
  },
  { description: 'The display options for the axis label.' },
)

export const AxisLabelReferenceOptionsSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
  },
  { description: 'The reference that specifies where the axis label is applied to.' },
)

export const AxisLabelOptionsSchema = t.Object(
  {
    FontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    CustomLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyTo: t.Optional(t.Intersect([AxisLabelReferenceOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'The label options for a chart axis. You must specify the field that the label is targeted to.',
  },
)

export const AxisLabelOptionsListSchema = t.Array(AxisLabelOptionsSchema, { maxItems: 100 })

export const ChartAxisLabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    SortIconVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    AxisLabelOptions: t.Optional(t.Intersect([AxisLabelOptionsListSchema, t.Unknown()])),
  },
  { description: 'The label options for an axis on a chart.' },
)

export const LegendPositionSchema = t.UnionEnum(['AUTO', 'RIGHT', 'BOTTOM', 'TOP'], {
  default: undefined,
})

export const LegendOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
    Position: t.Optional(t.Intersect([LegendPositionSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
  },
  { description: 'The options for the legend setup of a visual.' },
)

export const FieldLabelTypeSchema = t.Object(
  {
    FieldId: t.Optional(t.Intersect([FieldIdSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The field label type.' },
)

export const DataPathLabelTypeSchema = t.Object(
  {
    FieldId: t.Optional(t.Intersect([FieldIdSchema, t.Unknown()])),
    FieldValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The option that specifies individual data values for labels.' },
)

export const RangeEndsLabelTypeSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The range ends label type of a data path label.' },
)

export const MinimumLabelTypeSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The minimum label of a data path label.' },
)

export const MaximumLabelTypeSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The maximum label of a data path label.' },
)

export const DataLabelTypeSchema = t.Object(
  {
    FieldLabelType: t.Optional(t.Intersect([FieldLabelTypeSchema, t.Unknown()])),
    DataPathLabelType: t.Optional(t.Intersect([DataPathLabelTypeSchema, t.Unknown()])),
    RangeEndsLabelType: t.Optional(t.Intersect([RangeEndsLabelTypeSchema, t.Unknown()])),
    MinimumLabelType: t.Optional(t.Intersect([MinimumLabelTypeSchema, t.Unknown()])),
    MaximumLabelType: t.Optional(t.Intersect([MaximumLabelTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const DataLabelTypesSchema = t.Array(DataLabelTypeSchema, { maxItems: 100 })

export const DataLabelPositionSchema = t.UnionEnum(
  ['INSIDE', 'OUTSIDE', 'LEFT', 'TOP', 'BOTTOM', 'RIGHT'],
  { default: undefined },
)

export const DataLabelContentSchema = t.UnionEnum(['VALUE', 'PERCENT', 'VALUE_AND_PERCENT'], {
  default: undefined,
})

export const DataLabelOverlapSchema = t.UnionEnum(['DISABLE_OVERLAP', 'ENABLE_OVERLAP'], {
  default: undefined,
})

export const DataLabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    CategoryLabelVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    MeasureLabelVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    DataLabelTypes: t.Optional(t.Intersect([DataLabelTypesSchema, t.Unknown()])),
    Position: t.Optional(t.Intersect([DataLabelPositionSchema, t.Unknown()])),
    LabelContent: t.Optional(t.Intersect([DataLabelContentSchema, t.Unknown()])),
    LabelFontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    LabelColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Overlap: t.Optional(t.Intersect([DataLabelOverlapSchema, t.Unknown()])),
  },
  { description: 'The options that determine the presentation of the data labels.' },
)

export const SelectedTooltipTypeSchema = t.UnionEnum(['BASIC', 'DETAILED'], { default: undefined })

export const TooltipTitleTypeSchema = t.UnionEnum(['NONE', 'PRIMARY_VALUE'], { default: undefined })

export const FieldTooltipItemSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The tooltip item for the fields.' },
)

export const ColumnTooltipItemSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Aggregation: t.Optional(t.Intersect([AggregationFunctionSchema, t.Unknown()])),
  },
  { description: 'The tooltip item for the columns that are not part of a field well.' },
)

export const TooltipItemSchema = t.Object(
  {
    FieldTooltipItem: t.Optional(t.Intersect([FieldTooltipItemSchema, t.Unknown()])),
    ColumnTooltipItem: t.Optional(t.Intersect([ColumnTooltipItemSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const TooltipItemListSchema = t.Array(TooltipItemSchema, { maxItems: 100 })

export const FieldBasedTooltipSchema = t.Object(
  {
    AggregationVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    TooltipTitleType: t.Optional(t.Intersect([TooltipTitleTypeSchema, t.Unknown()])),
    TooltipFields: t.Optional(t.Intersect([TooltipItemListSchema, t.Unknown()])),
  },
  { description: 'The setup for the detailed tooltip.' },
)

export const TooltipOptionsSchema = t.Object(
  {
    TooltipVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    SelectedTooltipType: t.Optional(t.Intersect([SelectedTooltipTypeSchema, t.Unknown()])),
    FieldBasedTooltip: t.Optional(t.Intersect([FieldBasedTooltipSchema, t.Unknown()])),
  },
  { description: 'The display options for the visual tooltip.' },
)

export const ReferenceLineStaticDataConfigurationSchema = t.Object(
  { Value: t.Intersect([SensitiveDoubleSchema, t.Unknown()]) },
  { description: 'The static data configuration of the reference line data configuration.' },
)

export const ReferenceLineDynamicDataConfigurationSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    MeasureAggregationFunction: t.Intersect([AggregationFunctionSchema, t.Unknown()]),
    Calculation: t.Intersect([NumericalAggregationFunctionSchema, t.Unknown()]),
  },
  { description: 'The dynamic configuration of the reference line data configuration.' },
)

export const AxisBindingSchema = t.UnionEnum(['PRIMARY_YAXIS', 'SECONDARY_YAXIS'], {
  default: undefined,
})

export const ReferenceLineDataConfigurationSchema = t.Object(
  {
    StaticConfiguration: t.Optional(
      t.Intersect([ReferenceLineStaticDataConfigurationSchema, t.Unknown()]),
    ),
    DynamicConfiguration: t.Optional(
      t.Intersect([ReferenceLineDynamicDataConfigurationSchema, t.Unknown()]),
    ),
    AxisBinding: t.Optional(t.Intersect([AxisBindingSchema, t.Unknown()])),
  },
  { description: 'The data configuration of the reference line.' },
)

export const ReferenceLinePatternTypeSchema = t.UnionEnum(['SOLID', 'DASHED', 'DOTTED'], {
  default: undefined,
})

export const ReferenceLineStyleConfigurationSchema = t.Object(
  {
    Pattern: t.Optional(t.Intersect([ReferenceLinePatternTypeSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  { description: 'The style configuration of the reference line.' },
)

export const ReferenceLineValueLabelRelativePositionSchema = t.UnionEnum(
  ['BEFORE_CUSTOM_LABEL', 'AFTER_CUSTOM_LABEL'],
  { default: undefined },
)

export const ReferenceLineValueLabelConfigurationSchema = t.Object(
  {
    RelativePosition: t.Optional(
      t.Intersect([ReferenceLineValueLabelRelativePositionSchema, t.Unknown()]),
    ),
    FormatConfiguration: t.Optional(t.Intersect([NumericFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The value label configuration of the label in a reference line.' },
)

export const ReferenceLineCustomLabelConfigurationSchema = t.Object(
  { CustomLabel: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { description: 'The configuration for a custom label on a <code>ReferenceLine</code>.' },
)

export const ReferenceLineLabelHorizontalPositionSchema = t.UnionEnum(['LEFT', 'CENTER', 'RIGHT'], {
  default: undefined,
})

export const ReferenceLineLabelVerticalPositionSchema = t.UnionEnum(['ABOVE', 'BELOW'], {
  default: undefined,
})

export const ReferenceLineLabelConfigurationSchema = t.Object(
  {
    ValueLabelConfiguration: t.Optional(
      t.Intersect([ReferenceLineValueLabelConfigurationSchema, t.Unknown()]),
    ),
    CustomLabelConfiguration: t.Optional(
      t.Intersect([ReferenceLineCustomLabelConfigurationSchema, t.Unknown()]),
    ),
    FontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    HorizontalPosition: t.Optional(
      t.Intersect([ReferenceLineLabelHorizontalPositionSchema, t.Unknown()]),
    ),
    VerticalPosition: t.Optional(
      t.Intersect([ReferenceLineLabelVerticalPositionSchema, t.Unknown()]),
    ),
  },
  { description: 'The label configuration of a reference line.' },
)

export const ReferenceLineSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([WidgetStatusSchema, t.Unknown()])),
    DataConfiguration: t.Intersect([ReferenceLineDataConfigurationSchema, t.Unknown()]),
    StyleConfiguration: t.Optional(
      t.Intersect([ReferenceLineStyleConfigurationSchema, t.Unknown()]),
    ),
    LabelConfiguration: t.Optional(
      t.Intersect([ReferenceLineLabelConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The reference line visual display options.' },
)

export const ReferenceLineListSchema = t.Array(ReferenceLineSchema, { maxItems: 20 })

export const ContributorDimensionListSchema = t.Array(ColumnIdentifierSchema, {
  minItems: 1,
  maxItems: 4,
})

export const ContributionAnalysisDefaultSchema = t.Object(
  {
    MeasureFieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    ContributorDimensions: t.Intersect([ContributorDimensionListSchema, t.Unknown()]),
  },
  { description: 'The contribution analysis visual display for a line, pie, or bar chart.' },
)

export const ContributionAnalysisDefaultListSchema = t.Array(ContributionAnalysisDefaultSchema, {
  minItems: 1,
  maxItems: 200,
})

export const BarChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([BarChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([BarChartSortConfigurationSchema, t.Unknown()])),
    Orientation: t.Optional(t.Intersect([BarChartOrientationSchema, t.Unknown()])),
    BarsArrangement: t.Optional(t.Intersect([BarsArrangementSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
    SmallMultiplesOptions: t.Optional(t.Intersect([SmallMultiplesOptionsSchema, t.Unknown()])),
    CategoryAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ValueAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    ValueLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    ReferenceLines: t.Optional(t.Intersect([ReferenceLineListSchema, t.Unknown()])),
    ContributionAnalysisDefaults: t.Optional(
      t.Intersect([ContributionAnalysisDefaultListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a <code>BarChartVisual</code>.' },
)

export const ExplicitHierarchyColumnListSchema = t.Array(ColumnIdentifierSchema, {
  minItems: 2,
  maxItems: 10,
})

export const NumericEqualityDrillDownFilterSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'The category drill down filter.' },
)

export const CategoryValueSchema = t.String({ maxLength: 512 })

export const CategoryValueListSchema = t.Array(CategoryValueSchema, { maxItems: 100000 })

export const CategoryDrillDownFilterSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    CategoryValues: t.Intersect([CategoryValueListSchema, t.Unknown()]),
  },
  { description: 'The numeric equality type drill down filter.' },
)

export const TimestampSchema = t.Date()

export const TimeRangeDrillDownFilterSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    RangeMinimum: t.Intersect([TimestampSchema, t.Unknown()]),
    RangeMaximum: t.Intersect([TimestampSchema, t.Unknown()]),
    TimeGranularity: t.Intersect([TimeGranularitySchema, t.Unknown()]),
  },
  { description: 'The time range drill down filter.' },
)

export const DrillDownFilterSchema = t.Object(
  {
    NumericEqualityFilter: t.Optional(
      t.Intersect([NumericEqualityDrillDownFilterSchema, t.Unknown()]),
    ),
    CategoryFilter: t.Optional(t.Intersect([CategoryDrillDownFilterSchema, t.Unknown()])),
    TimeRangeFilter: t.Optional(t.Intersect([TimeRangeDrillDownFilterSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const DrillDownFilterListSchema = t.Array(DrillDownFilterSchema, { maxItems: 10 })

export const ExplicitHierarchySchema = t.Object(
  {
    HierarchyId: t.Intersect([HierarchyIdSchema, t.Unknown()]),
    Columns: t.Intersect([ExplicitHierarchyColumnListSchema, t.Unknown()]),
    DrillDownFilters: t.Optional(t.Intersect([DrillDownFilterListSchema, t.Unknown()])),
  },
  {
    description:
      "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
  },
)

export const DateTimeHierarchySchema = t.Object(
  {
    HierarchyId: t.Intersect([HierarchyIdSchema, t.Unknown()]),
    DrillDownFilters: t.Optional(t.Intersect([DrillDownFilterListSchema, t.Unknown()])),
  },
  { description: 'The option that determines the hierarchy of any <code>DateTime</code> fields.' },
)

export const PredefinedHierarchyColumnListSchema = t.Array(ColumnIdentifierSchema, {
  minItems: 1,
  maxItems: 10,
})

export const PredefinedHierarchySchema = t.Object(
  {
    HierarchyId: t.Intersect([HierarchyIdSchema, t.Unknown()]),
    Columns: t.Intersect([PredefinedHierarchyColumnListSchema, t.Unknown()]),
    DrillDownFilters: t.Optional(t.Intersect([DrillDownFilterListSchema, t.Unknown()])),
  },
  {
    description:
      'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
  },
)

export const ColumnHierarchySchema = t.Object(
  {
    ExplicitHierarchy: t.Optional(t.Intersect([ExplicitHierarchySchema, t.Unknown()])),
    DateTimeHierarchy: t.Optional(t.Intersect([DateTimeHierarchySchema, t.Unknown()])),
    PredefinedHierarchy: t.Optional(t.Intersect([PredefinedHierarchySchema, t.Unknown()])),
  },
  { description: 'The option that determines the hierarchy of the fields for a visual element.' },
)

export const ColumnHierarchyListSchema = t.Array(ColumnHierarchySchema, { maxItems: 2 })

export const BarChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([BarChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const KPIFieldWellsSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    TargetValues: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    TrendGroups: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a KPI visual.' },
)

export const KPISortConfigurationSchema = t.Object(
  { TrendGroupSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])) },
  { description: 'The sort configuration of a KPI visual.' },
)

export const ProgressBarOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  {
    description: 'The options that determine the presentation of the progress bar of a KPI visual.',
  },
)

export const TrendArrowOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The options that determine the presentation of trend arrows in a KPI visual.' },
)

export const SecondaryValueOptionsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  {
    description:
      'The options that determine the presentation of the secondary value of a KPI visual.',
  },
)

export const ComparisonMethodSchema = t.UnionEnum(['DIFFERENCE', 'PERCENT_DIFFERENCE', 'PERCENT'], {
  default: undefined,
})

export const ComparisonFormatConfigurationSchema = t.Object(
  {
    NumberDisplayFormatConfiguration: t.Optional(
      t.Intersect([NumberDisplayFormatConfigurationSchema, t.Unknown()]),
    ),
    PercentageDisplayFormatConfiguration: t.Optional(
      t.Intersect([PercentageDisplayFormatConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ComparisonConfigurationSchema = t.Object(
  {
    ComparisonMethod: t.Optional(t.Intersect([ComparisonMethodSchema, t.Unknown()])),
    ComparisonFormat: t.Optional(t.Intersect([ComparisonFormatConfigurationSchema, t.Unknown()])),
  },
  { description: 'The comparison display configuration of a KPI or gauge chart.' },
)

export const PrimaryValueDisplayTypeSchema = t.UnionEnum(['HIDDEN', 'COMPARISON', 'ACTUAL'], {
  default: undefined,
})

export const KPIOptionsSchema = t.Object(
  {
    ProgressBar: t.Optional(t.Intersect([ProgressBarOptionsSchema, t.Unknown()])),
    TrendArrows: t.Optional(t.Intersect([TrendArrowOptionsSchema, t.Unknown()])),
    SecondaryValue: t.Optional(t.Intersect([SecondaryValueOptionsSchema, t.Unknown()])),
    Comparison: t.Optional(t.Intersect([ComparisonConfigurationSchema, t.Unknown()])),
    PrimaryValueDisplayType: t.Optional(t.Intersect([PrimaryValueDisplayTypeSchema, t.Unknown()])),
    PrimaryValueFontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    SecondaryValueFontConfiguration: t.Optional(
      t.Intersect([FontConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The options that determine the presentation of a KPI visual.' },
)

export const KPIConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([KPIFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([KPISortConfigurationSchema, t.Unknown()])),
    KPIOptions: t.Optional(t.Intersect([KPIOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a KPI visual.' },
)

export const KPIPrimaryValueConditionalFormattingSchema = t.Object(
  {
    TextColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
    Icon: t.Optional(t.Intersect([ConditionalFormattingIconSchema, t.Unknown()])),
  },
  { description: 'The conditional formatting for the primary value of a KPI visual.' },
)

export const KPIProgressBarConditionalFormattingSchema = t.Object(
  { ForegroundColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])) },
  { description: 'The conditional formatting for the progress bar of a KPI visual.' },
)

export const KPIConditionalFormattingOptionSchema = t.Object(
  {
    PrimaryValue: t.Optional(
      t.Intersect([KPIPrimaryValueConditionalFormattingSchema, t.Unknown()]),
    ),
    ProgressBar: t.Optional(t.Intersect([KPIProgressBarConditionalFormattingSchema, t.Unknown()])),
  },
  { description: 'The conditional formatting options of a KPI visual.' },
)

export const KPIConditionalFormattingOptionListSchema = t.Array(
  KPIConditionalFormattingOptionSchema,
  { maxItems: 100 },
)

export const KPIConditionalFormattingSchema = t.Object(
  {
    ConditionalFormattingOptions: t.Optional(
      t.Intersect([KPIConditionalFormattingOptionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The conditional formatting of a KPI visual.' },
)

export const KPIVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([KPIConfigurationSchema, t.Unknown()])),
    ConditionalFormatting: t.Optional(t.Intersect([KPIConditionalFormattingSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const PieChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    SmallMultiples: t.Optional(t.Intersect([SmallMultiplesDimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a pie chart.' },
)

export const PieChartFieldWellsSchema = t.Object(
  {
    PieChartAggregatedFieldWells: t.Optional(
      t.Intersect([PieChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const PieChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    SmallMultiplesSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    SmallMultiplesLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The sort configuration of a pie chart.' },
)

export const ArcThicknessSchema = t.UnionEnum(['SMALL', 'MEDIUM', 'LARGE', 'WHOLE'], {
  default: undefined,
})

export const ArcOptionsSchema = t.Object(
  { ArcThickness: t.Optional(t.Intersect([ArcThicknessSchema, t.Unknown()])) },
  {
    description: 'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
  },
)

export const DonutCenterOptionsSchema = t.Object(
  { LabelVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  {
    description:
      "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
  },
)

export const DonutOptionsSchema = t.Object(
  {
    ArcOptions: t.Optional(t.Intersect([ArcOptionsSchema, t.Unknown()])),
    DonutCenterOptions: t.Optional(t.Intersect([DonutCenterOptionsSchema, t.Unknown()])),
  },
  { description: 'The options for configuring a donut chart or pie chart.' },
)

export const PieChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([PieChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([PieChartSortConfigurationSchema, t.Unknown()])),
    DonutOptions: t.Optional(t.Intersect([DonutOptionsSchema, t.Unknown()])),
    SmallMultiplesOptions: t.Optional(t.Intersect([SmallMultiplesOptionsSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ValueLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
    ContributionAnalysisDefaults: t.Optional(
      t.Intersect([ContributionAnalysisDefaultListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a pie chart.' },
)

export const PieChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([PieChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const GaugeChartFieldWellsSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    TargetValues: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a <code>GaugeChartVisual</code>.' },
)

export const ArcAxisDisplayRangeSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The arc axis range of a <code>GaugeChartVisual</code>.' },
)

export const ArcAxisConfigurationSchema = t.Object(
  {
    Range: t.Optional(t.Intersect([ArcAxisDisplayRangeSchema, t.Unknown()])),
    ReserveRange: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The arc axis configuration of a <code>GaugeChartVisual</code>.' },
)

export const ArcThicknessOptionsSchema = t.UnionEnum(['SMALL', 'MEDIUM', 'LARGE'], {
  default: undefined,
})

export const ArcConfigurationSchema = t.Object(
  {
    ArcAngle: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ArcThickness: t.Optional(t.Intersect([ArcThicknessOptionsSchema, t.Unknown()])),
  },
  { description: 'The arc configuration of a <code>GaugeChartVisual</code>.' },
)

export const GaugeChartOptionsSchema = t.Object(
  {
    PrimaryValueDisplayType: t.Optional(t.Intersect([PrimaryValueDisplayTypeSchema, t.Unknown()])),
    Comparison: t.Optional(t.Intersect([ComparisonConfigurationSchema, t.Unknown()])),
    ArcAxis: t.Optional(t.Intersect([ArcAxisConfigurationSchema, t.Unknown()])),
    Arc: t.Optional(t.Intersect([ArcConfigurationSchema, t.Unknown()])),
    PrimaryValueFontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
  },
)

export const GaugeChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([GaugeChartFieldWellsSchema, t.Unknown()])),
    GaugeChartOptions: t.Optional(t.Intersect([GaugeChartOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    TooltipOptions: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a <code>GaugeChartVisual</code>.' },
)

export const GaugeChartPrimaryValueConditionalFormattingSchema = t.Object(
  {
    TextColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])),
    Icon: t.Optional(t.Intersect([ConditionalFormattingIconSchema, t.Unknown()])),
  },
  {
    description:
      'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
  },
)

export const GaugeChartArcConditionalFormattingSchema = t.Object(
  { ForegroundColor: t.Optional(t.Intersect([ConditionalFormattingColorSchema, t.Unknown()])) },
  {
    description:
      'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
  },
)

export const GaugeChartConditionalFormattingOptionSchema = t.Object(
  {
    PrimaryValue: t.Optional(
      t.Intersect([GaugeChartPrimaryValueConditionalFormattingSchema, t.Unknown()]),
    ),
    Arc: t.Optional(t.Intersect([GaugeChartArcConditionalFormattingSchema, t.Unknown()])),
  },
  { description: 'Conditional formatting options of a <code>GaugeChartVisual</code>.' },
)

export const GaugeChartConditionalFormattingOptionListSchema = t.Array(
  GaugeChartConditionalFormattingOptionSchema,
  { maxItems: 100 },
)

export const GaugeChartConditionalFormattingSchema = t.Object(
  {
    ConditionalFormattingOptions: t.Optional(
      t.Intersect([GaugeChartConditionalFormattingOptionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The conditional formatting of a <code>GaugeChartVisual</code>.' },
)

export const GaugeChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([GaugeChartConfigurationSchema, t.Unknown()])),
    ConditionalFormatting: t.Optional(
      t.Intersect([GaugeChartConditionalFormattingSchema, t.Unknown()]),
    ),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const LineChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Colors: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    SmallMultiples: t.Optional(t.Intersect([SmallMultiplesDimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a line chart.' },
)

export const LineChartFieldWellsSchema = t.Object(
  {
    LineChartAggregatedFieldWells: t.Optional(
      t.Intersect([LineChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  { description: 'The field well configuration of a line chart.' },
)

export const LineChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
    ColorItemsLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
    SmallMultiplesSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    SmallMultiplesLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The sort configuration of a line chart.' },
)

export const PeriodsForwardSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const PeriodsBackwardSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const PredictionIntervalSchema = t.Integer({ minimum: 50, maximum: 95 })

export const SeasonalitySchema = t.Integer({ minimum: 1, maximum: 180 })

export const TimeBasedForecastPropertiesSchema = t.Object(
  {
    PeriodsForward: t.Optional(t.Intersect([PeriodsForwardSchema, t.Unknown()])),
    PeriodsBackward: t.Optional(t.Intersect([PeriodsBackwardSchema, t.Unknown()])),
    UpperBoundary: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LowerBoundary: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    PredictionInterval: t.Optional(t.Intersect([PredictionIntervalSchema, t.Unknown()])),
    Seasonality: t.Optional(t.Intersect([SeasonalitySchema, t.Unknown()])),
  },
  { description: 'The forecast properties setup of a forecast in the line chart.' },
)

export const WhatIfPointScenarioSchema = t.Object(
  {
    Date: t.Intersect([TimestampSchema, t.Unknown()]),
    Value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Provides the forecast to meet the target for a particular date.' },
)

export const WhatIfRangeScenarioSchema = t.Object(
  {
    StartDate: t.Intersect([TimestampSchema, t.Unknown()]),
    EndDate: t.Intersect([TimestampSchema, t.Unknown()]),
    Value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Provides the forecast to meet the target for a particular date range.' },
)

export const ForecastScenarioSchema = t.Object(
  {
    WhatIfPointScenario: t.Optional(t.Intersect([WhatIfPointScenarioSchema, t.Unknown()])),
    WhatIfRangeScenario: t.Optional(t.Intersect([WhatIfRangeScenarioSchema, t.Unknown()])),
  },
  { description: 'The forecast scenario of a forecast in the line chart.' },
)

export const ForecastConfigurationSchema = t.Object(
  {
    ForecastProperties: t.Optional(t.Intersect([TimeBasedForecastPropertiesSchema, t.Unknown()])),
    Scenario: t.Optional(t.Intersect([ForecastScenarioSchema, t.Unknown()])),
  },
  { description: "The forecast configuration that is used in a line chart's display properties." },
)

export const ForecastConfigurationListSchema = t.Array(ForecastConfigurationSchema, {
  maxItems: 10,
})

export const LineChartTypeSchema = t.UnionEnum(['LINE', 'AREA', 'STACKED_AREA'], {
  default: undefined,
})

export const MissingDataTreatmentOptionSchema = t.UnionEnum(
  ['INTERPOLATE', 'SHOW_AS_ZERO', 'SHOW_AS_BLANK'],
  { default: undefined },
)

export const MissingDataConfigurationSchema = t.Object(
  { TreatmentOption: t.Optional(t.Intersect([MissingDataTreatmentOptionSchema, t.Unknown()])) },
  {
    description:
      'The configuration options that determine how missing data is treated during the rendering of a line chart.',
  },
)

export const MissingDataConfigurationListSchema = t.Array(MissingDataConfigurationSchema, {
  maxItems: 100,
})

export const LineSeriesAxisDisplayOptionsSchema = t.Object(
  {
    AxisOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    MissingDataConfigurations: t.Optional(
      t.Intersect([MissingDataConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'The series axis configuration of a line chart.' },
)

export const LineInterpolationSchema = t.UnionEnum(['LINEAR', 'SMOOTH', 'STEPPED'], {
  default: undefined,
})

export const LineChartLineStyleSchema = t.UnionEnum(['SOLID', 'DOTTED', 'DASHED'], {
  default: undefined,
})

export const LineChartLineStyleSettingsSchema = t.Object(
  {
    LineVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    LineInterpolation: t.Optional(t.Intersect([LineInterpolationSchema, t.Unknown()])),
    LineStyle: t.Optional(t.Intersect([LineChartLineStyleSchema, t.Unknown()])),
    LineWidth: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
  },
  { description: 'Line styles options for a line series in <code>LineChartVisual</code>.' },
)

export const LineChartMarkerShapeSchema = t.UnionEnum(
  ['CIRCLE', 'TRIANGLE', 'SQUARE', 'DIAMOND', 'ROUNDED_SQUARE'],
  { default: undefined },
)

export const LineChartMarkerStyleSettingsSchema = t.Object(
  {
    MarkerVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    MarkerShape: t.Optional(t.Intersect([LineChartMarkerShapeSchema, t.Unknown()])),
    MarkerSize: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    MarkerColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  { description: 'Marker styles options for a line series in <code>LineChartVisual</code>.' },
)

export const LineChartDefaultSeriesSettingsSchema = t.Object(
  {
    AxisBinding: t.Optional(t.Intersect([AxisBindingSchema, t.Unknown()])),
    LineStyleSettings: t.Optional(t.Intersect([LineChartLineStyleSettingsSchema, t.Unknown()])),
    MarkerStyleSettings: t.Optional(t.Intersect([LineChartMarkerStyleSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
  },
)

export const LineChartSeriesSettingsSchema = t.Object(
  {
    LineStyleSettings: t.Optional(t.Intersect([LineChartLineStyleSettingsSchema, t.Unknown()])),
    MarkerStyleSettings: t.Optional(t.Intersect([LineChartMarkerStyleSettingsSchema, t.Unknown()])),
  },
  { description: 'The options that determine the presentation of a line series in the visual' },
)

export const FieldSeriesItemSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    AxisBinding: t.Intersect([AxisBindingSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([LineChartSeriesSettingsSchema, t.Unknown()])),
  },
  { description: 'The field series item configuration of a line chart.' },
)

export const DataFieldSeriesItemSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    FieldValue: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    AxisBinding: t.Intersect([AxisBindingSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([LineChartSeriesSettingsSchema, t.Unknown()])),
  },
  { description: 'The data field series item configuration of a line chart.' },
)

export const SeriesItemSchema = t.Object(
  {
    FieldSeriesItem: t.Optional(t.Intersect([FieldSeriesItemSchema, t.Unknown()])),
    DataFieldSeriesItem: t.Optional(t.Intersect([DataFieldSeriesItemSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const SeriesItemListSchema = t.Array(SeriesItemSchema, { maxItems: 10 })

export const LineChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([LineChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([LineChartSortConfigurationSchema, t.Unknown()])),
    ForecastConfigurations: t.Optional(t.Intersect([ForecastConfigurationListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([LineChartTypeSchema, t.Unknown()])),
    SmallMultiplesOptions: t.Optional(t.Intersect([SmallMultiplesOptionsSchema, t.Unknown()])),
    XAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    XAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    PrimaryYAxisDisplayOptions: t.Optional(
      t.Intersect([LineSeriesAxisDisplayOptionsSchema, t.Unknown()]),
    ),
    PrimaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    SecondaryYAxisDisplayOptions: t.Optional(
      t.Intersect([LineSeriesAxisDisplayOptionsSchema, t.Unknown()]),
    ),
    SecondaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    DefaultSeriesSettings: t.Optional(
      t.Intersect([LineChartDefaultSeriesSettingsSchema, t.Unknown()]),
    ),
    Series: t.Optional(t.Intersect([SeriesItemListSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    ReferenceLines: t.Optional(t.Intersect([ReferenceLineListSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    ContributionAnalysisDefaults: t.Optional(
      t.Intersect([ContributionAnalysisDefaultListSchema, t.Unknown()]),
    ),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a line chart.' },
)

export const LineChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([LineChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const HeatMapDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const HeatMapMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const HeatMapAggregatedFieldWellsSchema = t.Object(
  {
    Rows: t.Optional(t.Intersect([HeatMapDimensionFieldListSchema, t.Unknown()])),
    Columns: t.Optional(t.Intersect([HeatMapDimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([HeatMapMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field wells of a heat map.' },
)

export const HeatMapFieldWellsSchema = t.Object(
  {
    HeatMapAggregatedFieldWells: t.Optional(
      t.Intersect([HeatMapAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const HeatMapSortConfigurationSchema = t.Object(
  {
    HeatMapRowSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    HeatMapColumnSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    HeatMapRowItemsLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
    HeatMapColumnItemsLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The sort configuration of a heat map.' },
)

export const DataColorSchema = t.Object(
  {
    Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    DataValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Determines the color that is applied to a particular data value.' },
)

export const ColorScaleColorListSchema = t.Array(DataColorSchema, { minItems: 2, maxItems: 3 })

export const ColorFillTypeSchema = t.UnionEnum(['DISCRETE', 'GRADIENT'], { default: undefined })

export const ColorScaleSchema = t.Object(
  {
    Colors: t.Intersect([ColorScaleColorListSchema, t.Unknown()]),
    ColorFillType: t.Intersect([ColorFillTypeSchema, t.Unknown()]),
    NullValueColor: t.Optional(t.Intersect([DataColorSchema, t.Unknown()])),
  },
  { description: 'Determines the color scale that is applied to the visual.' },
)

export const HeatMapConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([HeatMapFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([HeatMapSortConfigurationSchema, t.Unknown()])),
    RowLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColumnLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorScale: t.Optional(t.Intersect([ColorScaleSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a heat map.' },
)

export const HeatMapVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([HeatMapConfigurationSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const TreeMapDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const TreeMapMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const TreeMapAggregatedFieldWellsSchema = t.Object(
  {
    Groups: t.Optional(t.Intersect([TreeMapDimensionFieldListSchema, t.Unknown()])),
    Sizes: t.Optional(t.Intersect([TreeMapMeasureFieldListSchema, t.Unknown()])),
    Colors: t.Optional(t.Intersect([TreeMapMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'Aggregated field wells of a tree map.' },
)

export const TreeMapFieldWellsSchema = t.Object(
  {
    TreeMapAggregatedFieldWells: t.Optional(
      t.Intersect([TreeMapAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const TreeMapSortConfigurationSchema = t.Object(
  {
    TreeMapSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    TreeMapGroupItemsLimitConfiguration: t.Optional(
      t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The sort configuration of a tree map.' },
)

export const TreeMapConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([TreeMapFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([TreeMapSortConfigurationSchema, t.Unknown()])),
    GroupLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    SizeLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorScale: t.Optional(t.Intersect([ColorScaleSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a tree map.' },
)

export const TreeMapVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([TreeMapConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const GeospatialMapAggregatedFieldWellsSchema = t.Object(
  {
    Geospatial: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Colors: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field wells for a geospatial map.' },
)

export const GeospatialMapFieldWellsSchema = t.Object(
  {
    GeospatialMapAggregatedFieldWells: t.Optional(
      t.Intersect([GeospatialMapAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const LatitudeSchema = t.Number({ format: 'double', minimum: -90, maximum: 90 })

export const LongitudeSchema = t.Number({ format: 'double', minimum: -1800, maximum: 1800 })

export const GeospatialCoordinateBoundsSchema = t.Object(
  {
    North: t.Intersect([LatitudeSchema, t.Unknown()]),
    South: t.Intersect([LatitudeSchema, t.Unknown()]),
    West: t.Intersect([LongitudeSchema, t.Unknown()]),
    East: t.Intersect([LongitudeSchema, t.Unknown()]),
  },
  { description: 'The bound options (north, south, west, east) of the geospatial window options.' },
)

export const MapZoomModeSchema = t.UnionEnum(['AUTO', 'MANUAL'], { default: undefined })

export const GeospatialWindowOptionsSchema = t.Object(
  {
    Bounds: t.Optional(t.Intersect([GeospatialCoordinateBoundsSchema, t.Unknown()])),
    MapZoomMode: t.Optional(t.Intersect([MapZoomModeSchema, t.Unknown()])),
  },
  { description: 'The window options of the geospatial map visual.' },
)

export const BaseMapStyleTypeSchema = t.UnionEnum(
  ['LIGHT_GRAY', 'DARK_GRAY', 'STREET', 'IMAGERY'],
  { default: undefined },
)

export const GeospatialMapStyleOptionsSchema = t.Object(
  { BaseMapStyle: t.Optional(t.Intersect([BaseMapStyleTypeSchema, t.Unknown()])) },
  { description: 'The map style options of the geospatial map.' },
)

export const GeospatialSelectedPointStyleSchema = t.UnionEnum(['POINT', 'CLUSTER'], {
  default: undefined,
})

export const SimpleClusterMarkerSchema = t.Object(
  { Color: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])) },
  { description: 'The simple cluster marker of the cluster marker.' },
)

export const ClusterMarkerSchema = t.Object(
  { SimpleClusterMarker: t.Optional(t.Intersect([SimpleClusterMarkerSchema, t.Unknown()])) },
  { description: 'The cluster marker that is a part of the cluster marker configuration.' },
)

export const ClusterMarkerConfigurationSchema = t.Object(
  { ClusterMarker: t.Optional(t.Intersect([ClusterMarkerSchema, t.Unknown()])) },
  { description: 'The cluster marker configuration of the geospatial map selected point style.' },
)

export const GeospatialPointStyleOptionsSchema = t.Object(
  {
    SelectedPointStyle: t.Optional(t.Intersect([GeospatialSelectedPointStyleSchema, t.Unknown()])),
    ClusterMarkerConfiguration: t.Optional(
      t.Intersect([ClusterMarkerConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The point style of the geospatial map.' },
)

export const GeospatialMapConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([GeospatialMapFieldWellsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    WindowOptions: t.Optional(t.Intersect([GeospatialWindowOptionsSchema, t.Unknown()])),
    MapStyleOptions: t.Optional(t.Intersect([GeospatialMapStyleOptionsSchema, t.Unknown()])),
    PointStyleOptions: t.Optional(t.Intersect([GeospatialPointStyleOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(VisualPaletteSchema),
  },
  { description: 'The configuration of a <code>GeospatialMapVisual</code>.' },
)

export const GeospatialMapVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([GeospatialMapConfigurationSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const FilledMapDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const FilledMapMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const FilledMapAggregatedFieldWellsSchema = t.Object(
  {
    Geospatial: t.Optional(t.Intersect([FilledMapDimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FilledMapMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well of the filled map.' },
)

export const FilledMapFieldWellsSchema = t.Object(
  {
    FilledMapAggregatedFieldWells: t.Optional(
      t.Intersect([FilledMapAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FilledMapSortConfigurationSchema = t.Object(
  { CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])) },
  { description: 'The sort configuration of a <code>FilledMapVisual</code>.' },
)

export const FilledMapConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([FilledMapFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([FilledMapSortConfigurationSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    WindowOptions: t.Optional(t.Intersect([GeospatialWindowOptionsSchema, t.Unknown()])),
    MapStyleOptions: t.Optional(t.Intersect([GeospatialMapStyleOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration for a <code>FilledMapVisual</code>.' },
)

export const ShapeConditionalFormatSchema = t.Object(
  { BackgroundColor: t.Intersect([ConditionalFormattingColorSchema, t.Unknown()]) },
  { description: 'The shape conditional formatting of a filled map visual.' },
)

export const FilledMapShapeConditionalFormattingSchema = t.Object(
  {
    FieldId: t.Intersect([FieldIdSchema, t.Unknown()]),
    Format: t.Optional(t.Intersect([ShapeConditionalFormatSchema, t.Unknown()])),
  },
  { description: 'The conditional formatting that determines the shape of the filled map.' },
)

export const FilledMapConditionalFormattingOptionSchema = t.Object(
  { Shape: t.Intersect([FilledMapShapeConditionalFormattingSchema, t.Unknown()]) },
  { description: 'Conditional formatting options of a <code>FilledMapVisual</code>.' },
)

export const FilledMapConditionalFormattingOptionListSchema = t.Array(
  FilledMapConditionalFormattingOptionSchema,
  { maxItems: 200 },
)

export const FilledMapConditionalFormattingSchema = t.Object(
  {
    ConditionalFormattingOptions: t.Intersect([
      FilledMapConditionalFormattingOptionListSchema,
      t.Unknown(),
    ]),
  },
  { description: 'The conditional formatting of a <code>FilledMapVisual</code>.' },
)

export const FilledMapVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([FilledMapConfigurationSchema, t.Unknown()])),
    ConditionalFormatting: t.Optional(
      t.Intersect([FilledMapConditionalFormattingSchema, t.Unknown()]),
    ),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const FunnelChartDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const FunnelChartMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const FunnelChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([FunnelChartDimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FunnelChartMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a <code>FunnelChartVisual</code>.' },
)

export const FunnelChartFieldWellsSchema = t.Object(
  {
    FunnelChartAggregatedFieldWells: t.Optional(
      t.Intersect([FunnelChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FunnelChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a <code>FunnelChartVisual</code>.' },
)

export const FunnelChartMeasureDataLabelStyleSchema = t.UnionEnum(
  [
    'VALUE_ONLY',
    'PERCENTAGE_BY_FIRST_STAGE',
    'PERCENTAGE_BY_PREVIOUS_STAGE',
    'VALUE_AND_PERCENTAGE_BY_FIRST_STAGE',
    'VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE',
  ],
  { default: undefined },
)

export const FunnelChartDataLabelOptionsSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    CategoryLabelVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    MeasureLabelVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Position: t.Optional(t.Intersect([DataLabelPositionSchema, t.Unknown()])),
    LabelFontConfiguration: t.Optional(t.Intersect([FontConfigurationSchema, t.Unknown()])),
    LabelColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    MeasureDataLabelStyle: t.Optional(
      t.Intersect([FunnelChartMeasureDataLabelStyleSchema, t.Unknown()]),
    ),
  },
  { description: 'The options that determine the presentation of the data labels.' },
)

export const FunnelChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([FunnelChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([FunnelChartSortConfigurationSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ValueLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    DataLabelOptions: t.Optional(t.Intersect([FunnelChartDataLabelOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a <code>FunnelChartVisual</code>.' },
)

export const FunnelChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([FunnelChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = t.Object(
  {
    XAxis: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    YAxis: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well of a scatter plot.' },
)

export const ScatterPlotUnaggregatedFieldWellsSchema = t.Object(
  {
    XAxis: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    YAxis: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The unaggregated field wells of a scatter plot.' },
)

export const ScatterPlotFieldWellsSchema = t.Object(
  {
    ScatterPlotCategoricallyAggregatedFieldWells: t.Optional(
      t.Intersect([ScatterPlotCategoricallyAggregatedFieldWellsSchema, t.Unknown()]),
    ),
    ScatterPlotUnaggregatedFieldWells: t.Optional(
      t.Intersect([ScatterPlotUnaggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ScatterPlotConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([ScatterPlotFieldWellsSchema, t.Unknown()])),
    XAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    XAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    YAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    YAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a scatter plot.' },
)

export const ScatterPlotVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([ScatterPlotConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const ComboChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    BarValues: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Colors: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    LineValues: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field wells of a combo chart.' },
)

export const ComboChartFieldWellsSchema = t.Object(
  {
    ComboChartAggregatedFieldWells: t.Optional(
      t.Intersect([ComboChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ComboChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    ColorSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    ColorItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a <code>ComboChartVisual</code>.' },
)

export const ComboChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([ComboChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([ComboChartSortConfigurationSchema, t.Unknown()])),
    BarsArrangement: t.Optional(t.Intersect([BarsArrangementSchema, t.Unknown()])),
    CategoryAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    PrimaryYAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    PrimaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    SecondaryYAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    SecondaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    BarDataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    LineDataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    ReferenceLines: t.Optional(t.Intersect([ReferenceLineListSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a <code>ComboChartVisual</code>.' },
)

export const ComboChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([ComboChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const BoxPlotDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const BoxPlotMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 5 })

export const BoxPlotAggregatedFieldWellsSchema = t.Object(
  {
    GroupBy: t.Optional(t.Intersect([BoxPlotDimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([BoxPlotMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well for a box plot.' },
)

export const BoxPlotFieldWellsSchema = t.Object(
  {
    BoxPlotAggregatedFieldWells: t.Optional(
      t.Intersect([BoxPlotAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const BoxPlotSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    PaginationConfiguration: t.Optional(t.Intersect([PaginationConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a <code>BoxPlotVisual</code>.' },
)

export const BoxPlotFillStyleSchema = t.UnionEnum(['SOLID', 'TRANSPARENT'], { default: undefined })

export const BoxPlotStyleOptionsSchema = t.Object(
  { FillStyle: t.Optional(t.Intersect([BoxPlotFillStyleSchema, t.Unknown()])) },
  { description: 'The style options of the box plot.' },
)

export const BoxPlotOptionsSchema = t.Object(
  {
    StyleOptions: t.Optional(t.Intersect([BoxPlotStyleOptionsSchema, t.Unknown()])),
    OutlierVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    AllDataPointsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  },
  { description: 'The options of a box plot visual.' },
)

export const BoxPlotChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([BoxPlotFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([BoxPlotSortConfigurationSchema, t.Unknown()])),
    BoxPlotOptions: t.Optional(t.Intersect([BoxPlotOptionsSchema, t.Unknown()])),
    CategoryAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    PrimaryYAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    PrimaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Legend: t.Optional(LegendOptionsSchema),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    ReferenceLines: t.Optional(t.Intersect([ReferenceLineListSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration of a <code>BoxPlotVisual</code>.' },
)

export const BoxPlotVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([BoxPlotChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const WaterfallChartAggregatedFieldWellsSchema = t.Object(
  {
    Categories: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
    Breakdowns: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a waterfall visual.' },
)

export const WaterfallChartFieldWellsSchema = t.Object(
  {
    WaterfallChartAggregatedFieldWells: t.Optional(
      t.Intersect([WaterfallChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  { description: 'The field well configuration of a waterfall visual.' },
)

export const WaterfallChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    BreakdownItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a waterfall visual.' },
)

export const WaterfallChartOptionsSchema = t.Object(
  { TotalBarLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The options that determine the presentation of a waterfall visual.' },
)

export const WaterfallChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([WaterfallChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(
      t.Intersect([WaterfallChartSortConfigurationSchema, t.Unknown()]),
    ),
    WaterfallChartOptions: t.Optional(t.Intersect([WaterfallChartOptionsSchema, t.Unknown()])),
    CategoryAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    CategoryAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    PrimaryYAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    PrimaryYAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration for a waterfall visual.' },
)

export const WaterfallVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([WaterfallChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const HistogramMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const HistogramAggregatedFieldWellsSchema = t.Object(
  { Values: t.Optional(t.Intersect([HistogramMeasureFieldListSchema, t.Unknown()])) },
  { description: 'The field well configuration of a histogram.' },
)

export const HistogramFieldWellsSchema = t.Object(
  {
    HistogramAggregatedFieldWells: t.Optional(
      t.Intersect([HistogramAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  { description: 'The field well configuration of a histogram.' },
)

export const HistogramBinTypeSchema = t.UnionEnum(['BIN_COUNT', 'BIN_WIDTH'], {
  default: undefined,
})

export const BinCountValueSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BinCountOptionsSchema = t.Object(
  { Value: t.Optional(t.Intersect([BinCountValueSchema, t.Unknown()])) },
  { description: 'The options that determine the bin count of a histogram.' },
)

export const BinWidthValueSchema = t.Number({ format: 'double', minimum: 0 })

export const BinCountLimitSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const BinWidthOptionsSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BinWidthValueSchema, t.Unknown()])),
    BinCountLimit: t.Optional(t.Intersect([BinCountLimitSchema, t.Unknown()])),
  },
  { description: 'The options that determine the bin width of a histogram.' },
)

export const HistogramBinOptionsSchema = t.Object(
  {
    SelectedBinType: t.Optional(t.Intersect([HistogramBinTypeSchema, t.Unknown()])),
    BinCount: t.Optional(t.Intersect([BinCountOptionsSchema, t.Unknown()])),
    BinWidth: t.Optional(t.Intersect([BinWidthOptionsSchema, t.Unknown()])),
    StartValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The options that determine the presentation of histogram bins.' },
)

export const HistogramConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([HistogramFieldWellsSchema, t.Unknown()])),
    XAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    XAxisLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    YAxisDisplayOptions: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    BinOptions: t.Optional(t.Intersect([HistogramBinOptionsSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([TooltipOptionsSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
  },
  { description: 'The configuration for a <code>HistogramVisual</code>.' },
)

export const HistogramVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([HistogramConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const WordCloudDimensionFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 10 })

export const WordCloudMeasureFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 1 })

export const WordCloudAggregatedFieldWellsSchema = t.Object(
  {
    GroupBy: t.Optional(t.Intersect([WordCloudDimensionFieldListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([WordCloudMeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field wells of a word cloud.' },
)

export const WordCloudFieldWellsSchema = t.Object(
  {
    WordCloudAggregatedFieldWells: t.Optional(
      t.Intersect([WordCloudAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const WordCloudSortConfigurationSchema = t.Object(
  {
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a word cloud visual.' },
)

export const WordCloudWordOrientationSchema = t.UnionEnum(
  ['HORIZONTAL', 'HORIZONTAL_AND_VERTICAL'],
  { default: undefined },
)

export const WordCloudWordScalingSchema = t.UnionEnum(['EMPHASIZE', 'NORMAL'], {
  default: undefined,
})

export const WordCloudCloudLayoutSchema = t.UnionEnum(['FLUID', 'NORMAL'], { default: undefined })

export const WordCloudWordCasingSchema = t.UnionEnum(['LOWER_CASE', 'EXISTING_CASE'], {
  default: undefined,
})

export const WordCloudWordPaddingSchema = t.UnionEnum(['NONE', 'SMALL', 'MEDIUM', 'LARGE'], {
  default: undefined,
})

export const WordCloudMaximumStringLengthSchema = t.Integer({ minimum: 1, maximum: 100 })

export const WordCloudOptionsSchema = t.Object(
  {
    WordOrientation: t.Optional(t.Intersect([WordCloudWordOrientationSchema, t.Unknown()])),
    WordScaling: t.Optional(t.Intersect([WordCloudWordScalingSchema, t.Unknown()])),
    CloudLayout: t.Optional(t.Intersect([WordCloudCloudLayoutSchema, t.Unknown()])),
    WordCasing: t.Optional(t.Intersect([WordCloudWordCasingSchema, t.Unknown()])),
    WordPadding: t.Optional(t.Intersect([WordCloudWordPaddingSchema, t.Unknown()])),
    MaximumStringLength: t.Optional(t.Intersect([WordCloudMaximumStringLengthSchema, t.Unknown()])),
  },
  { description: 'The word cloud options for a word cloud visual.' },
)

export const WordCloudChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([WordCloudFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([WordCloudSortConfigurationSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    WordCloudOptions: t.Optional(t.Intersect([WordCloudOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a word cloud visual.' },
)

export const WordCloudVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([WordCloudChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const TopBottomRankedComputationResultSizeSchema = t.Integer({ minimum: 1, maximum: 20 })

export const TopBottomComputationTypeSchema = t.UnionEnum(['TOP', 'BOTTOM'], { default: undefined })

export const TopBottomRankedComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    ResultSize: t.Optional(t.Intersect([TopBottomRankedComputationResultSizeSchema, t.Unknown()])),
    Type: t.Intersect([TopBottomComputationTypeSchema, t.Unknown()]),
  },
  { description: 'The top ranked and bottom ranked computation configuration.' },
)

export const TopBottomMoversComputationMoverSizeSchema = t.Integer({ minimum: 1, maximum: 20 })

export const TopBottomSortOrderSchema = t.UnionEnum(['PERCENT_DIFFERENCE', 'ABSOLUTE_DIFFERENCE'], {
  default: undefined,
})

export const TopBottomMoversComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Category: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    MoverSize: t.Optional(t.Intersect([TopBottomMoversComputationMoverSizeSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([TopBottomSortOrderSchema, t.Unknown()])),
    Type: t.Intersect([TopBottomComputationTypeSchema, t.Unknown()]),
  },
  { description: 'The top movers and bottom movers computation setup.' },
)

export const TotalAggregationComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Intersect([MeasureFieldSchema, t.Unknown()]),
  },
  { description: 'The total aggregation computation configuration.' },
)

export const MaximumMinimumComputationTypeSchema = t.UnionEnum(['MAXIMUM', 'MINIMUM'], {
  default: undefined,
})

export const MaximumMinimumComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    Type: t.Intersect([MaximumMinimumComputationTypeSchema, t.Unknown()]),
  },
  { description: 'The maximum and minimum computation configuration.' },
)

export const MetricComparisonComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    FromValue: t.Intersect([MeasureFieldSchema, t.Unknown()]),
    TargetValue: t.Intersect([MeasureFieldSchema, t.Unknown()]),
  },
  { description: 'The metric comparison computation configuration.' },
)

export const PeriodOverPeriodComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
  },
  { description: 'The period over period computation configuration.' },
)

export const PeriodToDateComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    PeriodTimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
  },
  { description: 'The period to date computation configuration.' },
)

export const GrowthRatePeriodSizeSchema = t.Integer({ minimum: 2, maximum: 52 })

export const GrowthRateComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    PeriodSize: t.Optional(t.Intersect([GrowthRatePeriodSizeSchema, t.Unknown()])),
  },
  { description: 'The growth rate computation configuration.' },
)

export const UniqueValuesComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Intersect([DimensionFieldSchema, t.Unknown()]),
  },
  { description: 'The unique values computation configuration.' },
)

export const ForecastComputationSeasonalitySchema = t.UnionEnum(['AUTOMATIC', 'CUSTOM'], {
  default: undefined,
})

export const ForecastComputationCustomSeasonalityValueSchema = t.Integer({
  minimum: 1,
  maximum: 180,
})

export const ForecastComputationSchema = t.Object(
  {
    ComputationId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Time: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([MeasureFieldSchema, t.Unknown()])),
    PeriodsForward: t.Optional(t.Intersect([PeriodsForwardSchema, t.Unknown()])),
    PeriodsBackward: t.Optional(t.Intersect([PeriodsBackwardSchema, t.Unknown()])),
    UpperBoundary: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LowerBoundary: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    PredictionInterval: t.Optional(t.Intersect([PredictionIntervalSchema, t.Unknown()])),
    Seasonality: t.Optional(t.Intersect([ForecastComputationSeasonalitySchema, t.Unknown()])),
    CustomSeasonalityValue: t.Optional(
      t.Intersect([ForecastComputationCustomSeasonalityValueSchema, t.Unknown()]),
    ),
  },
  { description: 'The forecast computation configuration.' },
)

export const ComputationSchema = t.Object(
  {
    TopBottomRanked: t.Optional(t.Intersect([TopBottomRankedComputationSchema, t.Unknown()])),
    TopBottomMovers: t.Optional(t.Intersect([TopBottomMoversComputationSchema, t.Unknown()])),
    TotalAggregation: t.Optional(t.Intersect([TotalAggregationComputationSchema, t.Unknown()])),
    MaximumMinimum: t.Optional(t.Intersect([MaximumMinimumComputationSchema, t.Unknown()])),
    MetricComparison: t.Optional(t.Intersect([MetricComparisonComputationSchema, t.Unknown()])),
    PeriodOverPeriod: t.Optional(t.Intersect([PeriodOverPeriodComputationSchema, t.Unknown()])),
    PeriodToDate: t.Optional(t.Intersect([PeriodToDateComputationSchema, t.Unknown()])),
    GrowthRate: t.Optional(t.Intersect([GrowthRateComputationSchema, t.Unknown()])),
    UniqueValues: t.Optional(t.Intersect([UniqueValuesComputationSchema, t.Unknown()])),
    Forecast: t.Optional(t.Intersect([ForecastComputationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ComputationListSchema = t.Array(ComputationSchema, { maxItems: 100 })

export const NarrativeStringSchema = t.String({ maxLength: 150000 })

export const CustomNarrativeOptionsSchema = t.Object(
  { Narrative: t.Intersect([NarrativeStringSchema, t.Unknown()]) },
  { description: 'The custom narrative options.' },
)

export const InsightConfigurationSchema = t.Object(
  {
    Computations: t.Optional(t.Intersect([ComputationListSchema, t.Unknown()])),
    CustomNarrative: t.Optional(t.Intersect([CustomNarrativeOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of an insight visual.' },
)

export const InsightVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    InsightConfiguration: t.Optional(t.Intersect([InsightConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    DataSetIdentifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const SankeyDiagramAggregatedFieldWellsSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DimensionFieldListSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([MeasureFieldListSchema, t.Unknown()])),
  },
  { description: 'The field well configuration of a sankey diagram.' },
)

export const SankeyDiagramFieldWellsSchema = t.Object(
  {
    SankeyDiagramAggregatedFieldWells: t.Optional(
      t.Intersect([SankeyDiagramAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  { description: 'The field well configuration of a sankey diagram.' },
)

export const SankeyDiagramSortConfigurationSchema = t.Object(
  {
    WeightSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    SourceItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    DestinationItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a sankey diagram.' },
)

export const SankeyDiagramChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([SankeyDiagramFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([SankeyDiagramSortConfigurationSchema, t.Unknown()])),
    DataLabels: t.Optional(t.Intersect([DataLabelOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a sankey diagram.' },
)

export const SankeyDiagramVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(
      t.Intersect([SankeyDiagramChartConfigurationSchema, t.Unknown()]),
    ),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const CustomContentTypeSchema = t.UnionEnum(['IMAGE', 'OTHER_EMBEDDED_CONTENT'], {
  default: undefined,
})

export const CustomContentImageScalingConfigurationSchema = t.UnionEnum(
  ['FIT_TO_HEIGHT', 'FIT_TO_WIDTH', 'DO_NOT_SCALE', 'SCALE_TO_VISUAL'],
  { default: undefined },
)

export const CustomContentConfigurationSchema = t.Object(
  {
    ContentUrl: t.Optional(t.Intersect([URLOperationTemplateSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([CustomContentTypeSchema, t.Unknown()])),
    ImageScaling: t.Optional(
      t.Intersect([CustomContentImageScalingConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a <code>CustomContentVisual</code>.' },
)

export const CustomContentVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([CustomContentConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    DataSetIdentifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const EmptyVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    DataSetIdentifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
  },
)

export const RadarChartCategoryFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const RadarChartColorFieldListSchema = t.Array(DimensionFieldSchema, { maxItems: 1 })

export const RadarChartValuesFieldListSchema = t.Array(MeasureFieldSchema, { maxItems: 20 })

export const RadarChartAggregatedFieldWellsSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([RadarChartCategoryFieldListSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([RadarChartColorFieldListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([RadarChartValuesFieldListSchema, t.Unknown()])),
  },
  { description: 'The aggregated field well configuration of a <code>RadarChartVisual</code>.' },
)

export const RadarChartFieldWellsSchema = t.Object(
  {
    RadarChartAggregatedFieldWells: t.Optional(
      t.Intersect([RadarChartAggregatedFieldWellsSchema, t.Unknown()]),
    ),
  },
  { description: 'The field wells of a radar chart visual.' },
)

export const RadarChartSortConfigurationSchema = t.Object(
  {
    CategorySort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    CategoryItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
    ColorSort: t.Optional(t.Intersect([FieldSortOptionsListSchema, t.Unknown()])),
    ColorItemsLimit: t.Optional(t.Intersect([ItemsLimitConfigurationSchema, t.Unknown()])),
  },
  { description: 'The sort configuration of a <code>RadarChartVisual</code>.' },
)

export const RadarChartShapeSchema = t.UnionEnum(['CIRCLE', 'POLYGON'], { default: undefined })

export const RadarChartAreaStyleSettingsSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The configured style settings of a radar chart.' },
)

export const RadarChartSeriesSettingsSchema = t.Object(
  { AreaStyleSettings: t.Optional(t.Intersect([RadarChartAreaStyleSettingsSchema, t.Unknown()])) },
  { description: 'The series settings of a radar chart.' },
)

export const RadarChartStartAngleSchema = t.Number({
  format: 'double',
  minimum: -360,
  maximum: 360,
})

export const RadarChartConfigurationSchema = t.Object(
  {
    FieldWells: t.Optional(t.Intersect([RadarChartFieldWellsSchema, t.Unknown()])),
    SortConfiguration: t.Optional(t.Intersect([RadarChartSortConfigurationSchema, t.Unknown()])),
    Shape: t.Optional(t.Intersect([RadarChartShapeSchema, t.Unknown()])),
    BaseSeriesSettings: t.Optional(t.Intersect([RadarChartSeriesSettingsSchema, t.Unknown()])),
    StartAngle: t.Optional(t.Intersect([RadarChartStartAngleSchema, t.Unknown()])),
    VisualPalette: t.Optional(t.Intersect([VisualPaletteSchema, t.Unknown()])),
    AlternateBandColorsVisibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    AlternateBandEvenColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    AlternateBandOddColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    CategoryAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    CategoryLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    ColorAxis: t.Optional(t.Intersect([AxisDisplayOptionsSchema, t.Unknown()])),
    ColorLabelOptions: t.Optional(t.Intersect([ChartAxisLabelOptionsSchema, t.Unknown()])),
    Legend: t.Optional(t.Intersect([LegendOptionsSchema, t.Unknown()])),
  },
  { description: 'The configuration of a <code>RadarChartVisual</code>.' },
)

export const RadarChartVisualSchema = t.Object(
  {
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([VisualTitleLabelOptionsSchema, t.Unknown()])),
    Subtitle: t.Optional(t.Intersect([VisualSubtitleLabelOptionsSchema, t.Unknown()])),
    ChartConfiguration: t.Optional(t.Intersect([RadarChartConfigurationSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([VisualCustomActionListSchema, t.Unknown()])),
    ColumnHierarchies: t.Optional(t.Intersect([ColumnHierarchyListSchema, t.Unknown()])),
  },
  { description: 'A radar chart visual.' },
)

export const VisualSchema = t.Object(
  {
    TableVisual: t.Optional(t.Intersect([TableVisualSchema, t.Unknown()])),
    PivotTableVisual: t.Optional(t.Intersect([PivotTableVisualSchema, t.Unknown()])),
    BarChartVisual: t.Optional(t.Intersect([BarChartVisualSchema, t.Unknown()])),
    KPIVisual: t.Optional(t.Intersect([KPIVisualSchema, t.Unknown()])),
    PieChartVisual: t.Optional(t.Intersect([PieChartVisualSchema, t.Unknown()])),
    GaugeChartVisual: t.Optional(t.Intersect([GaugeChartVisualSchema, t.Unknown()])),
    LineChartVisual: t.Optional(t.Intersect([LineChartVisualSchema, t.Unknown()])),
    HeatMapVisual: t.Optional(t.Intersect([HeatMapVisualSchema, t.Unknown()])),
    TreeMapVisual: t.Optional(t.Intersect([TreeMapVisualSchema, t.Unknown()])),
    GeospatialMapVisual: t.Optional(t.Intersect([GeospatialMapVisualSchema, t.Unknown()])),
    FilledMapVisual: t.Optional(t.Intersect([FilledMapVisualSchema, t.Unknown()])),
    FunnelChartVisual: t.Optional(t.Intersect([FunnelChartVisualSchema, t.Unknown()])),
    ScatterPlotVisual: t.Optional(t.Intersect([ScatterPlotVisualSchema, t.Unknown()])),
    ComboChartVisual: t.Optional(t.Intersect([ComboChartVisualSchema, t.Unknown()])),
    BoxPlotVisual: t.Optional(t.Intersect([BoxPlotVisualSchema, t.Unknown()])),
    WaterfallVisual: t.Optional(t.Intersect([WaterfallVisualSchema, t.Unknown()])),
    HistogramVisual: t.Optional(t.Intersect([HistogramVisualSchema, t.Unknown()])),
    WordCloudVisual: t.Optional(t.Intersect([WordCloudVisualSchema, t.Unknown()])),
    InsightVisual: t.Optional(t.Intersect([InsightVisualSchema, t.Unknown()])),
    SankeyDiagramVisual: t.Optional(t.Intersect([SankeyDiagramVisualSchema, t.Unknown()])),
    CustomContentVisual: t.Optional(t.Intersect([CustomContentVisualSchema, t.Unknown()])),
    EmptyVisual: t.Optional(t.Intersect([EmptyVisualSchema, t.Unknown()])),
    RadarChartVisual: t.Optional(t.Intersect([RadarChartVisualSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const VisualListSchema = t.Array(VisualSchema, { maxItems: 30 })

export const SheetTextBoxContentSchema = t.String({ maxLength: 150000 })

export const SheetTextBoxSchema = t.Object(
  {
    SheetTextBoxId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Content: t.Optional(t.Intersect([SheetTextBoxContentSchema, t.Unknown()])),
  },
  { description: 'A text box.' },
)

export const SheetTextBoxListSchema = t.Array(SheetTextBoxSchema, { maxItems: 100 })

export const LayoutElementTypeSchema = t.UnionEnum(
  ['VISUAL', 'FILTER_CONTROL', 'PARAMETER_CONTROL', 'TEXT_BOX'],
  { default: undefined },
)

export const GridLayoutElementColumnIndexSchema = t.Integer({ minimum: 0, maximum: 35 })

export const GridLayoutElementColumnSpanSchema = t.Integer({ minimum: 1, maximum: 36 })

export const GridLayoutElementRowIndexSchema = t.Integer({ minimum: 0, maximum: 9009 })

export const GridLayoutElementRowSpanSchema = t.Integer({ minimum: 1, maximum: 21 })

export const GridLayoutElementSchema = t.Object(
  {
    ElementId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    ElementType: t.Intersect([LayoutElementTypeSchema, t.Unknown()]),
    ColumnIndex: t.Optional(t.Intersect([GridLayoutElementColumnIndexSchema, t.Unknown()])),
    ColumnSpan: t.Intersect([GridLayoutElementColumnSpanSchema, t.Unknown()]),
    RowIndex: t.Optional(t.Intersect([GridLayoutElementRowIndexSchema, t.Unknown()])),
    RowSpan: t.Intersect([GridLayoutElementRowSpanSchema, t.Unknown()]),
  },
  { description: 'An element within a grid layout.' },
)

export const GridLayoutElementListSchema = t.Array(GridLayoutElementSchema, { maxItems: 430 })

export const ResizeOptionSchema = t.UnionEnum(['FIXED', 'RESPONSIVE'], { default: undefined })

export const GridLayoutScreenCanvasSizeOptionsSchema = t.Object(
  {
    ResizeOption: t.Intersect([ResizeOptionSchema, t.Unknown()]),
    OptimizedViewPortWidth: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
  },
  { description: 'The options that determine the sizing of the canvas used in a grid layout.' },
)

export const GridLayoutCanvasSizeOptionsSchema = t.Object(
  {
    ScreenCanvasSizeOptions: t.Optional(
      t.Intersect([GridLayoutScreenCanvasSizeOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration options for the canvas of a grid layout.' },
)

export const GridLayoutConfigurationSchema = t.Object(
  {
    Elements: t.Intersect([GridLayoutElementListSchema, t.Unknown()]),
    CanvasSizeOptions: t.Optional(GridLayoutCanvasSizeOptionsSchema),
  },
  {
    description:
      '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
  },
)

export const UnlimitedPixelLengthSchema = t.String({
  description:
    'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
})

export const SheetElementConfigurationOverridesSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The override configuration of the rendering rules of a sheet.' },
)

export const SheetElementRenderingRuleSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    ConfigurationOverrides: t.Intersect([SheetElementConfigurationOverridesSchema, t.Unknown()]),
  },
  { description: 'The rendering rules of a sheet that uses a free-form layout.' },
)

export const SheetElementRenderingRuleListSchema = t.Array(SheetElementRenderingRuleSchema, {
  maxItems: 10000,
})

export const FreeFormLayoutElementBorderStyleSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([HexColorWithTransparencySchema, t.Unknown()])),
  },
  { description: 'The background style configuration of a free-form layout element.' },
)

export const FreeFormLayoutElementBackgroundStyleSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([HexColorWithTransparencySchema, t.Unknown()])),
  },
  { description: 'The background style configuration of a free-form layout element.' },
)

export const LoadingAnimationSchema = t.Object(
  { Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])) },
  { description: 'The configuration of loading animation in free-form layout. ' },
)

export const FreeFormLayoutElementSchema = t.Object(
  {
    ElementId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    ElementType: t.Intersect([LayoutElementTypeSchema, t.Unknown()]),
    XAxisLocation: t.Intersect([PixelLengthSchema, t.Unknown()]),
    YAxisLocation: t.Intersect([UnlimitedPixelLengthSchema, t.Unknown()]),
    Width: t.Intersect([PixelLengthSchema, t.Unknown()]),
    Height: t.Intersect([PixelLengthSchema, t.Unknown()]),
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    RenderingRules: t.Optional(t.Intersect([SheetElementRenderingRuleListSchema, t.Unknown()])),
    BorderStyle: t.Optional(t.Intersect([FreeFormLayoutElementBorderStyleSchema, t.Unknown()])),
    SelectedBorderStyle: t.Optional(
      t.Intersect([FreeFormLayoutElementBorderStyleSchema, t.Unknown()]),
    ),
    BackgroundStyle: t.Optional(
      t.Intersect([FreeFormLayoutElementBackgroundStyleSchema, t.Unknown()]),
    ),
    LoadingAnimation: t.Optional(t.Intersect([LoadingAnimationSchema, t.Unknown()])),
  },
  { description: 'An element within a free-form layout.' },
)

export const FreeFromLayoutElementListSchema = t.Array(FreeFormLayoutElementSchema, {
  maxItems: 430,
})

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = t.Object(
  { OptimizedViewPortWidth: t.Intersect([PixelLengthSchema, t.Unknown()]) },
  {
    description: 'The options that determine the sizing of the canvas used in a free-form layout.',
  },
)

export const FreeFormLayoutCanvasSizeOptionsSchema = t.Object(
  {
    ScreenCanvasSizeOptions: t.Optional(
      t.Intersect([FreeFormLayoutScreenCanvasSizeOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration options for the canvas of a free-form layout.' },
)

export const FreeFormLayoutConfigurationSchema = t.Object(
  {
    Elements: t.Intersect([FreeFromLayoutElementListSchema, t.Unknown()]),
    CanvasSizeOptions: t.Optional(FreeFormLayoutCanvasSizeOptionsSchema),
  },
  { description: 'The configuration of a free-form layout.' },
)

export const FreeFormSectionLayoutConfigurationSchema = t.Object(
  { Elements: t.Intersect([FreeFromLayoutElementListSchema, t.Unknown()]) },
  { description: 'The free-form layout configuration of a section.' },
)

export const SectionLayoutConfigurationSchema = t.Object(
  { FreeFormLayout: t.Intersect([FreeFormSectionLayoutConfigurationSchema, t.Unknown()]) },
  { description: 'The layout configuration of a section.' },
)

export const LengthSchema = t.String({
  description: 'String based length that is composed of value and unit',
})

export const SpacingSchema = t.Object(
  {
    Top: t.Optional(t.Intersect([LengthSchema, t.Unknown()])),
    Bottom: t.Optional(t.Intersect([LengthSchema, t.Unknown()])),
    Left: t.Optional(t.Intersect([LengthSchema, t.Unknown()])),
    Right: t.Optional(t.Intersect([LengthSchema, t.Unknown()])),
  },
  { description: 'The configuration of spacing (often a margin or padding).' },
)

export const SectionStyleSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([PixelLengthSchema, t.Unknown()])),
    Padding: t.Optional(t.Intersect([SpacingSchema, t.Unknown()])),
  },
  { description: 'The options that style a section.' },
)

export const HeaderFooterSectionConfigurationSchema = t.Object(
  {
    SectionId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Layout: t.Intersect([SectionLayoutConfigurationSchema, t.Unknown()]),
    Style: t.Optional(t.Intersect([SectionStyleSchema, t.Unknown()])),
  },
  { description: 'The configuration of a header or footer section.' },
)

export const HeaderFooterSectionConfigurationListSchema = t.Array(
  HeaderFooterSectionConfigurationSchema,
  { maxItems: 1 },
)

export const BodySectionContentSchema = t.Object(
  { Layout: t.Optional(t.Intersect([SectionLayoutConfigurationSchema, t.Unknown()])) },
  { description: 'The configuration of content in a body section.' },
)

export const SectionPageBreakStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const SectionAfterPageBreakSchema = t.Object(
  { Status: t.Optional(t.Intersect([SectionPageBreakStatusSchema, t.Unknown()])) },
  { description: 'The configuration of a page break after a section.' },
)

export const SectionPageBreakConfigurationSchema = t.Object(
  { After: t.Optional(t.Intersect([SectionAfterPageBreakSchema, t.Unknown()])) },
  { description: 'The configuration of a page break for a section.' },
)

export const BodySectionConfigurationSchema = t.Object(
  {
    SectionId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Content: t.Intersect([BodySectionContentSchema, t.Unknown()]),
    Style: t.Optional(t.Intersect([SectionStyleSchema, t.Unknown()])),
    PageBreakConfiguration: t.Optional(
      t.Intersect([SectionPageBreakConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a body section.' },
)

export const BodySectionConfigurationListSchema = t.Array(BodySectionConfigurationSchema, {
  maxItems: 28,
})

export const PaperSizeSchema = t.UnionEnum(
  [
    'US_LETTER',
    'US_LEGAL',
    'US_TABLOID_LEDGER',
    'A0',
    'A1',
    'A2',
    'A3',
    'A4',
    'A5',
    'JIS_B4',
    'JIS_B5',
  ],
  { default: undefined },
)

export const PaperOrientationSchema = t.UnionEnum(['PORTRAIT', 'LANDSCAPE'], { default: undefined })

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = t.Object(
  {
    PaperSize: t.Optional(t.Intersect([PaperSizeSchema, t.Unknown()])),
    PaperOrientation: t.Optional(t.Intersect([PaperOrientationSchema, t.Unknown()])),
    PaperMargin: t.Optional(t.Intersect([SpacingSchema, t.Unknown()])),
  },
  { description: 'The options for a paper canvas of a section-based layout.' },
)

export const SectionBasedLayoutCanvasSizeOptionsSchema = t.Object(
  {
    PaperCanvasSizeOptions: t.Optional(
      t.Intersect([SectionBasedLayoutPaperCanvasSizeOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'The options for the canvas of a section-based layout.' },
)

export const SectionBasedLayoutConfigurationSchema = t.Object(
  {
    HeaderSections: t.Intersect([HeaderFooterSectionConfigurationListSchema, t.Unknown()]),
    BodySections: t.Intersect([BodySectionConfigurationListSchema, t.Unknown()]),
    FooterSections: t.Intersect([HeaderFooterSectionConfigurationListSchema, t.Unknown()]),
    CanvasSizeOptions: t.Intersect([SectionBasedLayoutCanvasSizeOptionsSchema, t.Unknown()]),
  },
  { description: 'The configuration for a section-based layout.' },
)

export const LayoutConfigurationSchema = t.Object(
  {
    GridLayout: t.Optional(t.Intersect([GridLayoutConfigurationSchema, t.Unknown()])),
    FreeFormLayout: t.Optional(t.Intersect([FreeFormLayoutConfigurationSchema, t.Unknown()])),
    SectionBasedLayout: t.Optional(
      t.Intersect([SectionBasedLayoutConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const LayoutSchema = t.Object(
  { Configuration: t.Intersect([LayoutConfigurationSchema, t.Unknown()]) },
  {
    description:
      '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const LayoutListSchema = t.Array(LayoutSchema, { minItems: 1, maxItems: 1 })

export const SheetControlLayoutConfigurationSchema = t.Object(
  { GridLayout: t.Optional(t.Intersect([GridLayoutConfigurationSchema, t.Unknown()])) },
  {
    description:
      'The configuration that determines the elements and canvas size options of sheet control.',
  },
)

export const SheetControlLayoutSchema = t.Object(
  { Configuration: t.Intersect([SheetControlLayoutConfigurationSchema, t.Unknown()]) },
  { description: 'A grid layout to define the placement of sheet control.' },
)

export const SheetControlLayoutListSchema = t.Array(SheetControlLayoutSchema, {
  minItems: 0,
  maxItems: 1,
})

export const SheetContentTypeSchema = t.UnionEnum(['PAGINATED', 'INTERACTIVE'], {
  default: undefined,
})

export const SheetDefinitionSchema = t.Object(
  {
    SheetId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([SheetTitleSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SheetDescriptionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SheetNameSchema, t.Unknown()])),
    ParameterControls: t.Optional(t.Intersect([ParameterControlListSchema, t.Unknown()])),
    FilterControls: t.Optional(t.Intersect([FilterControlListSchema, t.Unknown()])),
    Visuals: t.Optional(t.Intersect([VisualListSchema, t.Unknown()])),
    TextBoxes: t.Optional(t.Intersect([SheetTextBoxListSchema, t.Unknown()])),
    Layouts: t.Optional(t.Intersect([LayoutListSchema, t.Unknown()])),
    SheetControlLayouts: t.Optional(t.Intersect([SheetControlLayoutListSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([SheetContentTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
  },
)

export const SheetDefinitionListSchema = t.Array(SheetDefinitionSchema, { maxItems: 20 })

export const CalculatedFieldSchema = t.Object(
  {
    DataSetIdentifier: t.Intersect([DataSetIdentifierSchema, t.Unknown()]),
    Name: t.Intersect([ColumnNameSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { description: 'The calculated field of an analysis.' },
)

export const CalculatedFieldsSchema = t.Array(CalculatedFieldSchema, { maxItems: 100 })

export const ParameterValueTypeSchema = t.UnionEnum(['MULTI_VALUED', 'SINGLE_VALUED'], {
  default: undefined,
})

export const DynamicDefaultValueSchema = t.Object(
  {
    UserNameColumn: t.Optional(t.Intersect([ColumnIdentifierSchema, t.Unknown()])),
    GroupNameColumn: t.Optional(t.Intersect([ColumnIdentifierSchema, t.Unknown()])),
    DefaultValueColumn: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
  },
  { description: 'Defines different defaults to the users or groups based on mapping.' },
)

export const StringDefaultValuesSchema = t.Object(
  {
    DynamicValue: t.Optional(t.Intersect([DynamicDefaultValueSchema, t.Unknown()])),
    StaticValues: t.Optional(t.Intersect([StringDefaultValueListSchema, t.Unknown()])),
  },
  { description: 'The default values of the <code>StringParameterDeclaration</code>.' },
)

export const ValueWhenUnsetOptionSchema = t.UnionEnum(['RECOMMENDED_VALUE', 'NULL'], {
  default: undefined,
})

export const StringValueWhenUnsetConfigurationSchema = t.Object(
  {
    ValueWhenUnsetOption: t.Optional(t.Intersect([ValueWhenUnsetOptionSchema, t.Unknown()])),
    CustomValue: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
  },
)

export const StringParameterDeclarationSchema = t.Object(
  {
    ParameterValueType: t.Intersect([ParameterValueTypeSchema, t.Unknown()]),
    Name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DefaultValues: t.Optional(t.Intersect([StringDefaultValuesSchema, t.Unknown()])),
    ValueWhenUnset: t.Optional(t.Intersect([StringValueWhenUnsetConfigurationSchema, t.Unknown()])),
  },
  { description: 'A parameter declaration for the <code>String</code> data type.' },
)

export const DecimalDefaultValuesSchema = t.Object(
  {
    DynamicValue: t.Optional(t.Intersect([DynamicDefaultValueSchema, t.Unknown()])),
    StaticValues: t.Optional(t.Intersect([DecimalDefaultValueListSchema, t.Unknown()])),
  },
  { description: 'The default values of the <code>DecimalParameterDeclaration</code>.' },
)

export const DecimalValueWhenUnsetConfigurationSchema = t.Object(
  {
    ValueWhenUnsetOption: t.Optional(t.Intersect([ValueWhenUnsetOptionSchema, t.Unknown()])),
    CustomValue: t.Optional(t.Intersect([SensitiveDoubleSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
  },
)

export const DecimalParameterDeclarationSchema = t.Object(
  {
    ParameterValueType: t.Intersect([ParameterValueTypeSchema, t.Unknown()]),
    Name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DefaultValues: t.Optional(t.Intersect([DecimalDefaultValuesSchema, t.Unknown()])),
    ValueWhenUnset: t.Optional(
      t.Intersect([DecimalValueWhenUnsetConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A parameter declaration for the <code>Decimal</code> data type.' },
)

export const IntegerDefaultValuesSchema = t.Object(
  {
    DynamicValue: t.Optional(t.Intersect([DynamicDefaultValueSchema, t.Unknown()])),
    StaticValues: t.Optional(t.Intersect([IntegerDefaultValueListSchema, t.Unknown()])),
  },
  { description: 'The default values of the <code>IntegerParameterDeclaration</code>.' },
)

export const IntegerValueWhenUnsetConfigurationSchema = t.Object(
  {
    ValueWhenUnsetOption: t.Optional(t.Intersect([ValueWhenUnsetOptionSchema, t.Unknown()])),
    CustomValue: t.Optional(t.Intersect([SensitiveLongSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const IntegerParameterDeclarationSchema = t.Object(
  {
    ParameterValueType: t.Intersect([ParameterValueTypeSchema, t.Unknown()]),
    Name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DefaultValues: t.Optional(t.Intersect([IntegerDefaultValuesSchema, t.Unknown()])),
    ValueWhenUnset: t.Optional(
      t.Intersect([IntegerValueWhenUnsetConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A parameter declaration for the <code>Integer</code> data type.' },
)

export const RollingDateConfigurationSchema = t.Object(
  {
    DataSetIdentifier: t.Optional(t.Intersect([DataSetIdentifierSchema, t.Unknown()])),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { description: 'The rolling date configuration of a date time filter.' },
)

export const DateTimeDefaultValuesSchema = t.Object(
  {
    DynamicValue: t.Optional(t.Intersect([DynamicDefaultValueSchema, t.Unknown()])),
    StaticValues: t.Optional(t.Intersect([DateTimeDefaultValueListSchema, t.Unknown()])),
    RollingDate: t.Optional(t.Intersect([RollingDateConfigurationSchema, t.Unknown()])),
  },
  { description: 'The default values of the <code>DateTimeParameterDeclaration</code>.' },
)

export const DateTimeValueWhenUnsetConfigurationSchema = t.Object(
  {
    ValueWhenUnsetOption: t.Optional(t.Intersect([ValueWhenUnsetOptionSchema, t.Unknown()])),
    CustomValue: t.Optional(t.Intersect([SensitiveTimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
  },
)

export const DateTimeParameterDeclarationSchema = t.Object(
  {
    Name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    DefaultValues: t.Optional(t.Intersect([DateTimeDefaultValuesSchema, t.Unknown()])),
    TimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
    ValueWhenUnset: t.Optional(
      t.Intersect([DateTimeValueWhenUnsetConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A parameter declaration for the <code>DateTime</code> data type.' },
)

export const ParameterDeclarationSchema = t.Object(
  {
    StringParameterDeclaration: t.Optional(
      t.Intersect([StringParameterDeclarationSchema, t.Unknown()]),
    ),
    DecimalParameterDeclaration: t.Optional(
      t.Intersect([DecimalParameterDeclarationSchema, t.Unknown()]),
    ),
    IntegerParameterDeclaration: t.Optional(
      t.Intersect([IntegerParameterDeclarationSchema, t.Unknown()]),
    ),
    DateTimeParameterDeclaration: t.Optional(
      t.Intersect([DateTimeParameterDeclarationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ParameterDeclarationListSchema = t.Array(ParameterDeclarationSchema, { maxItems: 200 })

export const CategoryFilterMatchOperatorSchema = t.UnionEnum(
  ['EQUALS', 'DOES_NOT_EQUAL', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH'],
  { default: undefined },
)

export const CategoryFilterSelectAllOptionsSchema = t.Literal('FILTER_ALL_VALUES')

export const FilterListConfigurationSchema = t.Object(
  {
    MatchOperator: t.Intersect([CategoryFilterMatchOperatorSchema, t.Unknown()]),
    CategoryValues: t.Optional(t.Intersect([CategoryValueListSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([CategoryFilterSelectAllOptionsSchema, t.Unknown()])),
  },
  { description: 'A list of filter configurations.' },
)

export const FilterNullOptionSchema = t.UnionEnum(['ALL_VALUES', 'NULLS_ONLY', 'NON_NULLS_ONLY'], {
  default: undefined,
})

export const CustomFilterListConfigurationSchema = t.Object(
  {
    MatchOperator: t.Intersect([CategoryFilterMatchOperatorSchema, t.Unknown()]),
    CategoryValues: t.Optional(t.Intersect([CategoryValueListSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([CategoryFilterSelectAllOptionsSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
  },
  { description: 'A list of custom filter values.' },
)

export const CustomFilterConfigurationSchema = t.Object(
  {
    MatchOperator: t.Intersect([CategoryFilterMatchOperatorSchema, t.Unknown()]),
    CategoryValue: t.Optional(t.Intersect([CategoryValueSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([CategoryFilterSelectAllOptionsSchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
  },
  {
    description:
      'A custom filter that filters based on a single value. This filter can be partially matched.',
  },
)

export const CategoryFilterConfigurationSchema = t.Object(
  {
    FilterListConfiguration: t.Optional(t.Intersect([FilterListConfigurationSchema, t.Unknown()])),
    CustomFilterListConfiguration: t.Optional(
      t.Intersect([CustomFilterListConfigurationSchema, t.Unknown()]),
    ),
    CustomFilterConfiguration: t.Optional(
      t.Intersect([CustomFilterConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const CategoryFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Configuration: t.Intersect([CategoryFilterConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const NumericRangeFilterValueSchema = t.Object(
  {
    StaticValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Parameter: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
  },
  { description: 'The value input pf the numeric range filter.' },
)

export const NumericFilterSelectAllOptionsSchema = t.Literal('FILTER_ALL_VALUES')

export const NumericRangeFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    IncludeMinimum: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeMaximum: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RangeMinimum: t.Optional(t.Intersect([NumericRangeFilterValueSchema, t.Unknown()])),
    RangeMaximum: t.Optional(t.Intersect([NumericRangeFilterValueSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([NumericFilterSelectAllOptionsSchema, t.Unknown()])),
    AggregationFunction: t.Optional(t.Intersect([AggregationFunctionSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
  },
  {
    description:
      'A <code>NumericRangeFilter</code> filters values that are within the value range.',
  },
)

export const NumericEqualityMatchOperatorSchema = t.UnionEnum(['EQUALS', 'DOES_NOT_EQUAL'], {
  default: undefined,
})

export const NumericEqualityFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SelectAllOptions: t.Optional(t.Intersect([NumericFilterSelectAllOptionsSchema, t.Unknown()])),
    MatchOperator: t.Intersect([NumericEqualityMatchOperatorSchema, t.Unknown()]),
    AggregationFunction: t.Optional(t.Intersect([AggregationFunctionSchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
  },
  {
    description:
      'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
  },
)

export const TimeEqualityFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    TimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
  },
  {
    description:
      'A <code>TimeEqualityFilter</code> filters values that are equal to a given value.',
  },
)

export const TimeRangeFilterValueSchema = t.Object(
  {
    StaticValue: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RollingDate: t.Optional(t.Intersect([RollingDateConfigurationSchema, t.Unknown()])),
    Parameter: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const ExcludePeriodConfigurationSchema = t.Object(
  {
    Amount: t.Intersect([IntegerSchema, t.Unknown()]),
    Granularity: t.Intersect([TimeGranularitySchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([WidgetStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
  },
)

export const TimeRangeFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    IncludeMinimum: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeMaximum: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RangeMinimumValue: t.Optional(t.Intersect([TimeRangeFilterValueSchema, t.Unknown()])),
    RangeMaximumValue: t.Optional(t.Intersect([TimeRangeFilterValueSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
    ExcludePeriodConfiguration: t.Optional(
      t.Intersect([ExcludePeriodConfigurationSchema, t.Unknown()]),
    ),
    TimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
  },
  {
    description:
      'A <code>TimeRangeFilter</code> filters values that are between two specified values.',
  },
)

export const AnchorOptionSchema = t.Literal('NOW')

export const AnchorDateConfigurationSchema = t.Object(
  {
    AnchorOption: t.Optional(t.Intersect([AnchorOptionSchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
  },
  { description: 'The date configuration of the filter.' },
)

export const RelativeDateTypeSchema = t.UnionEnum(['PREVIOUS', 'THIS', 'LAST', 'NOW', 'NEXT'], {
  default: undefined,
})

export const RelativeDatesFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    AnchorDateConfiguration: t.Intersect([AnchorDateConfigurationSchema, t.Unknown()]),
    MinimumGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
    TimeGranularity: t.Intersect([TimeGranularitySchema, t.Unknown()]),
    RelativeDateType: t.Intersect([RelativeDateTypeSchema, t.Unknown()]),
    RelativeDateValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    NullOption: t.Intersect([FilterNullOptionSchema, t.Unknown()]),
    ExcludePeriodConfiguration: t.Optional(
      t.Intersect([ExcludePeriodConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A <code>RelativeDatesFilter</code> filters relative dates values.' },
)

export const AggregationSortConfigurationSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    SortDirection: t.Intersect([SortDirectionSchema, t.Unknown()]),
    AggregationFunction: t.Intersect([AggregationFunctionSchema, t.Unknown()]),
  },
  { description: 'The configuration options to sort aggregated values.' },
)

export const AggregationSortConfigurationListSchema = t.Array(AggregationSortConfigurationSchema, {
  maxItems: 100,
})

export const TopBottomFilterSchema = t.Object(
  {
    FilterId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AggregationSortConfigurations: t.Intersect([
      AggregationSortConfigurationListSchema,
      t.Unknown(),
    ]),
    TimeGranularity: t.Optional(t.Intersect([TimeGranularitySchema, t.Unknown()])),
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
  },
  {
    description: 'A <code>TopBottomFilter</code> filters values that are at the top or the bottom.',
  },
)

export const FilterSchema = t.Object(
  {
    CategoryFilter: t.Optional(t.Intersect([CategoryFilterSchema, t.Unknown()])),
    NumericRangeFilter: t.Optional(t.Intersect([NumericRangeFilterSchema, t.Unknown()])),
    NumericEqualityFilter: t.Optional(t.Intersect([NumericEqualityFilterSchema, t.Unknown()])),
    TimeEqualityFilter: t.Optional(t.Intersect([TimeEqualityFilterSchema, t.Unknown()])),
    TimeRangeFilter: t.Optional(t.Intersect([TimeRangeFilterSchema, t.Unknown()])),
    RelativeDatesFilter: t.Optional(t.Intersect([RelativeDatesFilterSchema, t.Unknown()])),
    TopBottomFilter: t.Optional(t.Intersect([TopBottomFilterSchema, t.Unknown()])),
  },
  {
    description:
      '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FilterListSchema = t.Array(FilterSchema, { maxItems: 20 })

export const FilterVisualScopeSchema = t.UnionEnum(['ALL_VISUALS', 'SELECTED_VISUALS'], {
  default: undefined,
})

export const FilteredVisualsListSchema = t.Array(ShortRestrictiveResourceIdSchema, { maxItems: 50 })

export const SheetVisualScopingConfigurationSchema = t.Object(
  {
    SheetId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Scope: t.Intersect([FilterVisualScopeSchema, t.Unknown()]),
    VisualIds: t.Optional(t.Intersect([FilteredVisualsListSchema, t.Unknown()])),
  },
  { description: 'The filter that is applied to the options.' },
)

export const SheetVisualScopingConfigurationsSchema = t.Array(
  SheetVisualScopingConfigurationSchema,
  { minItems: 1, maxItems: 50 },
)

export const SelectedSheetsFilterScopeConfigurationSchema = t.Object(
  {
    SheetVisualScopingConfigurations: t.Optional(
      t.Intersect([SheetVisualScopingConfigurationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const FilterScopeConfigurationSchema = t.Object(
  {
    SelectedSheets: t.Optional(
      t.Intersect([SelectedSheetsFilterScopeConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export const CrossDatasetTypesSchema = t.UnionEnum(['ALL_DATASETS', 'SINGLE_DATASET'], {
  default: undefined,
})

export const FilterGroupSchema = t.Object(
  {
    FilterGroupId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    Filters: t.Intersect([FilterListSchema, t.Unknown()]),
    ScopeConfiguration: t.Intersect([FilterScopeConfigurationSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([WidgetStatusSchema, t.Unknown()])),
    CrossDataset: t.Intersect([CrossDatasetTypesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export const FilterGroupListSchema = t.Array(FilterGroupSchema, { maxItems: 2000 })

export const ColumnRoleSchema = t.UnionEnum(['DIMENSION', 'MEASURE'], { default: undefined })

export const ColumnConfigurationSchema = t.Object(
  {
    Column: t.Intersect([ColumnIdentifierSchema, t.Unknown()]),
    FormatConfiguration: t.Optional(t.Intersect([FormatConfigurationSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([ColumnRoleSchema, t.Unknown()])),
  },
  { description: 'The general configuration of a column.' },
)

export const ColumnConfigurationListSchema = t.Array(ColumnConfigurationSchema, { maxItems: 200 })

export const DefaultGridLayoutConfigurationSchema = t.Object(
  { CanvasSizeOptions: t.Intersect([GridLayoutCanvasSizeOptionsSchema, t.Unknown()]) },
  {
    description: 'The options that determine the default settings for a grid layout configuration.',
  },
)

export const DefaultFreeFormLayoutConfigurationSchema = t.Object(
  { CanvasSizeOptions: t.Intersect([FreeFormLayoutCanvasSizeOptionsSchema, t.Unknown()]) },
  {
    description:
      'The options that determine the default settings of a free-form layout configuration.',
  },
)

export const DefaultInteractiveLayoutConfigurationSchema = t.Object(
  {
    Grid: t.Optional(t.Intersect([DefaultGridLayoutConfigurationSchema, t.Unknown()])),
    FreeForm: t.Optional(t.Intersect([DefaultFreeFormLayoutConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The options that determine the default settings for interactive layout configuration.',
  },
)

export const DefaultSectionBasedLayoutConfigurationSchema = t.Object(
  { CanvasSizeOptions: t.Intersect([SectionBasedLayoutCanvasSizeOptionsSchema, t.Unknown()]) },
  {
    description:
      'The options that determine the default settings for a section-based layout configuration.',
  },
)

export const DefaultPaginatedLayoutConfigurationSchema = t.Object(
  {
    SectionBased: t.Optional(
      t.Intersect([DefaultSectionBasedLayoutConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The options that determine the default settings for a paginated layout configuration.',
  },
)

export const DefaultNewSheetConfigurationSchema = t.Object(
  {
    InteractiveLayoutConfiguration: t.Optional(
      t.Intersect([DefaultInteractiveLayoutConfigurationSchema, t.Unknown()]),
    ),
    PaginatedLayoutConfiguration: t.Optional(
      t.Intersect([DefaultPaginatedLayoutConfigurationSchema, t.Unknown()]),
    ),
    SheetContentType: t.Optional(t.Intersect([SheetContentTypeSchema, t.Unknown()])),
  },
  { description: 'The configuration for default new sheet settings.' },
)

export const AnalysisDefaultsSchema = t.Object(
  { DefaultNewSheetConfiguration: t.Intersect([DefaultNewSheetConfigurationSchema, t.Unknown()]) },
  { description: 'The configuration for default analysis settings.' },
)

export const UnsupportedUserEditionExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateDashboardResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardSourceTemplateSchema = t.Object(
  {
    DataSetReferences: t.Intersect([DataSetReferenceListSchema, t.Unknown()]),
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Dashboard source template.' },
)

export const DashboardBehaviorSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const AdHocFilteringOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'An ad hoc (one-time) filtering option.' },
)

export const ExportToCSVOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'Export to .csv option.' },
)

export const DashboardUIStateSchema = t.UnionEnum(['EXPANDED', 'COLLAPSED'], { default: undefined })

export const SheetControlsOptionSchema = t.Object(
  { VisibilityState: t.Optional(t.Intersect([DashboardUIStateSchema, t.Unknown()])) },
  { description: 'Sheet controls option.' },
)

export const ExportHiddenFieldsOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'Determines if hidden fields are included in an exported dashboard.' },
)

export const DashboardVisualPublishOptionsSchema = t.Object(
  {
    ExportHiddenFieldsOption: t.Optional(
      t.Intersect([ExportHiddenFieldsOptionSchema, t.Unknown()]),
    ),
  },
  { description: 'The visual publish options of a visual in a dashboard' },
)

export const SheetLayoutElementMaximizationOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The sheet layout maximization options of a dashbaord.' },
)

export const VisualMenuOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The menu options for a visual.' },
)

export const VisualAxisSortOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The axis sort options for a visual.' },
)

export const ExportWithHiddenFieldsOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'Determines whether or not hidden fields are visible on exported dashbaords.' },
)

export const DataPointDrillUpDownOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The drill down options for data points in a dashbaord.' },
)

export const DataPointMenuLabelOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The data point menu options of a dashboard.' },
)

export const DataPointTooltipOptionSchema = t.Object(
  { AvailabilityStatus: t.Optional(t.Intersect([DashboardBehaviorSchema, t.Unknown()])) },
  { description: 'The data point tooltip options.' },
)

export const ResourceIdSchema = t.String()

export const CreateDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  IngestionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  IngestionId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RelationalTableCatalogSchema = t.String({ maxLength: 256 })

export const RelationalTableSchemaSchema = t.String({ maxLength: 64 })

export const RelationalTableNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const InputColumnDataTypeSchema = t.UnionEnum(
  ['STRING', 'INTEGER', 'DECIMAL', 'DATETIME', 'BIT', 'BOOLEAN', 'JSON'],
  { default: undefined },
)

export const InputColumnSchema = t.Object(
  {
    Name: t.Intersect([ColumnNameSchema, t.Unknown()]),
    Type: t.Intersect([InputColumnDataTypeSchema, t.Unknown()]),
  },
  { description: 'Metadata for a column that is used as the input of a transform operation.' },
)

export const InputColumnListSchema = t.Array(InputColumnSchema, { minItems: 1, maxItems: 2048 })

export const RelationalTableSchema = t.Object(
  {
    DataSourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Catalog: t.Optional(t.Intersect([RelationalTableCatalogSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([RelationalTableSchemaSchema, t.Unknown()])),
    Name: t.Intersect([RelationalTableNameSchema, t.Unknown()]),
    InputColumns: t.Intersect([InputColumnListSchema, t.Unknown()]),
  },
  { description: 'A physical table type for relational data sources.' },
)

export const CustomSqlNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const SqlQuerySchema = t.String({ minLength: 1, maxLength: 65536 })

export const CustomSqlSchema = t.Object(
  {
    DataSourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Name: t.Intersect([CustomSqlNameSchema, t.Unknown()]),
    SqlQuery: t.Intersect([SqlQuerySchema, t.Unknown()]),
    Columns: t.Optional(t.Intersect([InputColumnListSchema, t.Unknown()])),
  },
  { description: 'A physical table type built from the results of the custom SQL query.' },
)

export const FileFormatSchema = t.UnionEnum(['CSV', 'TSV', 'CLF', 'ELF', 'XLSX', 'JSON'], {
  default: undefined,
})

export const PositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TextQualifierSchema = t.UnionEnum(['DOUBLE_QUOTE', 'SINGLE_QUOTE'], {
  default: undefined,
})

export const DelimiterSchema = t.String({ minLength: 1, maxLength: 1 })

export const UploadSettingsSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    StartFromRow: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TextQualifier: t.Optional(t.Intersect([TextQualifierSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
  },
  { description: 'Information about the format for a source file or files.' },
)

export const S3SourceSchema = t.Object(
  {
    DataSourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    UploadSettings: t.Optional(t.Intersect([UploadSettingsSchema, t.Unknown()])),
    InputColumns: t.Intersect([InputColumnListSchema, t.Unknown()]),
  },
  { description: 'A physical table type for an S3 data source.' },
)

export const PhysicalTableSchema = t.Object(
  {
    RelationalTable: t.Optional(t.Intersect([RelationalTableSchema, t.Unknown()])),
    CustomSql: t.Optional(t.Intersect([CustomSqlSchema, t.Unknown()])),
    S3Source: t.Optional(t.Intersect([S3SourceSchema, t.Unknown()])),
  },
  {
    description:
      'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const LogicalTableAliasSchema = t.String({ minLength: 1, maxLength: 64 })

export const ProjectedColumnListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 2000 })

export const ProjectOperationSchema = t.Object(
  { ProjectedColumns: t.Intersect([ProjectedColumnListSchema, t.Unknown()]) },
  {
    description:
      'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
  },
)

export const FilterOperationSchema = t.Object(
  { ConditionExpression: t.Intersect([ExpressionSchema, t.Unknown()]) },
  { description: 'A transform operation that filters rows based on a condition.' },
)

export const ColumnIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const CalculatedColumnSchema = t.Object(
  {
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    ColumnId: t.Intersect([ColumnIdSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { description: 'A calculated column for a dataset.' },
)

export const CalculatedColumnListSchema = t.Array(CalculatedColumnSchema, {
  minItems: 1,
  maxItems: 128,
})

export const CreateColumnsOperationSchema = t.Object(
  { Columns: t.Intersect([CalculatedColumnListSchema, t.Unknown()]) },
  {
    description:
      'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
  },
)

export const RenameColumnOperationSchema = t.Object(
  {
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    NewColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
  },
  { description: 'A transform operation that renames a column.' },
)

export const ColumnDataTypeSchema = t.UnionEnum(['STRING', 'INTEGER', 'DECIMAL', 'DATETIME'], {
  default: undefined,
})

export const TypeCastFormatSchema = t.String({ maxLength: 32 })

export const CastColumnTypeOperationSchema = t.Object(
  {
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    NewColumnType: t.Intersect([ColumnDataTypeSchema, t.Unknown()]),
    Format: t.Optional(t.Intersect([TypeCastFormatSchema, t.Unknown()])),
  },
  { description: 'A transform operation that casts a column to a different type.' },
)

export const GeoSpatialDataRoleSchema = t.UnionEnum(
  ['COUNTRY', 'STATE', 'COUNTY', 'CITY', 'POSTCODE', 'LONGITUDE', 'LATITUDE'],
  { default: undefined },
)

export const ColumnDescriptiveTextSchema = t.String({ minLength: 0, maxLength: 500 })

export const ColumnDescriptionSchema = t.Object(
  { Text: t.Optional(t.Intersect([ColumnDescriptiveTextSchema, t.Unknown()])) },
  { description: 'Metadata that contains a description for a column.' },
)

export const ColumnTagSchema = t.Object(
  {
    ColumnGeographicRole: t.Optional(t.Intersect([GeoSpatialDataRoleSchema, t.Unknown()])),
    ColumnDescription: t.Optional(t.Intersect([ColumnDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const ColumnTagListSchema = t.Array(ColumnTagSchema, { minItems: 1, maxItems: 16 })

export const TagColumnOperationSchema = t.Object(
  {
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    Tags: t.Intersect([ColumnTagListSchema, t.Unknown()]),
  },
  { description: 'A transform operation that tags a column with additional information.' },
)

export const ColumnTagNameSchema = t.UnionEnum(['COLUMN_GEOGRAPHIC_ROLE', 'COLUMN_DESCRIPTION'], {
  default: undefined,
})

export const ColumnTagNamesSchema = t.Array(ColumnTagNameSchema)

export const UntagColumnOperationSchema = t.Object(
  {
    ColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    TagNames: t.Intersect([ColumnTagNamesSchema, t.Unknown()]),
  },
  { description: 'A transform operation that removes tags associated with a column.' },
)

export const TransformOperationSchema = t.Object(
  {
    ProjectOperation: t.Optional(t.Intersect([ProjectOperationSchema, t.Unknown()])),
    FilterOperation: t.Optional(t.Intersect([FilterOperationSchema, t.Unknown()])),
    CreateColumnsOperation: t.Optional(t.Intersect([CreateColumnsOperationSchema, t.Unknown()])),
    RenameColumnOperation: t.Optional(t.Intersect([RenameColumnOperationSchema, t.Unknown()])),
    CastColumnTypeOperation: t.Optional(t.Intersect([CastColumnTypeOperationSchema, t.Unknown()])),
    TagColumnOperation: t.Optional(t.Intersect([TagColumnOperationSchema, t.Unknown()])),
    UntagColumnOperation: t.Optional(UntagColumnOperationSchema),
  },
  {
    description:
      'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const TransformOperationListSchema = t.Array(TransformOperationSchema, {
  minItems: 1,
  maxItems: 2048,
})

export const LogicalTableIdSchema = t.String({
  pattern: '[0-9a-zA-Z-]*',
  minLength: 1,
  maxLength: 64,
})

export const JoinKeyPropertiesSchema = t.Object(
  { UniqueKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Properties associated with the columns participating in a join.' },
)

export const JoinTypeSchema = t.UnionEnum(['INNER', 'OUTER', 'LEFT', 'RIGHT'], {
  default: undefined,
})

export const OnClauseSchema = t.String({ minLength: 1, maxLength: 512 })

export const JoinInstructionSchema = t.Object(
  {
    LeftOperand: t.Intersect([LogicalTableIdSchema, t.Unknown()]),
    RightOperand: t.Intersect([LogicalTableIdSchema, t.Unknown()]),
    LeftJoinKeyProperties: t.Optional(t.Intersect([JoinKeyPropertiesSchema, t.Unknown()])),
    RightJoinKeyProperties: t.Optional(t.Intersect([JoinKeyPropertiesSchema, t.Unknown()])),
    Type: t.Intersect([JoinTypeSchema, t.Unknown()]),
    OnClause: t.Intersect([OnClauseSchema, t.Unknown()]),
  },
  { description: 'The instructions associated with a join. ' },
)

export const PhysicalTableIdSchema = t.String({
  pattern: '[0-9a-zA-Z-]*',
  minLength: 1,
  maxLength: 64,
})

export const LogicalTableSourceSchema = t.Object(
  {
    JoinInstruction: t.Optional(t.Intersect([JoinInstructionSchema, t.Unknown()])),
    PhysicalTableId: t.Optional(t.Intersect([PhysicalTableIdSchema, t.Unknown()])),
    DataSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const LogicalTableSchema = t.Object(
  {
    Alias: t.Intersect([LogicalTableAliasSchema, t.Unknown()]),
    DataTransforms: t.Optional(t.Intersect([TransformOperationListSchema, t.Unknown()])),
    Source: t.Intersect([LogicalTableSourceSchema, t.Unknown()]),
  },
  {
    description:
      'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
  },
)

export const ColumnGroupNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const GeoSpatialCountryCodeSchema = t.Literal('US')

export const ColumnListSchema = t.Array(ColumnNameSchema, { minItems: 1, maxItems: 16 })

export const GeoSpatialColumnGroupSchema = t.Object(
  {
    Name: t.Intersect([ColumnGroupNameSchema, t.Unknown()]),
    CountryCode: t.Optional(t.Intersect([GeoSpatialCountryCodeSchema, t.Unknown()])),
    Columns: t.Intersect([ColumnListSchema, t.Unknown()]),
  },
  { description: 'Geospatial column group that denotes a hierarchy.' },
)

export const ColumnGroupSchema = t.Object(
  { GeoSpatialColumnGroup: t.Optional(t.Intersect([GeoSpatialColumnGroupSchema, t.Unknown()])) },
  {
    description:
      'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const FieldFolderDescriptionSchema = t.String({ maxLength: 500 })

export const FolderColumnListSchema = t.Array(StringSchema, { maxItems: 5000 })

export const FieldFolderSchema = t.Object(
  {
    description: t.Optional(t.Intersect([FieldFolderDescriptionSchema, t.Unknown()])),
    columns: t.Optional(t.Intersect([FolderColumnListSchema, t.Unknown()])),
  },
  { description: 'A FieldFolder element is a folder that contains fields and nested subfolders.' },
)

export const RowLevelPermissionPolicySchema = t.UnionEnum(['GRANT_ACCESS', 'DENY_ACCESS'], {
  default: undefined,
})

export const RowLevelPermissionFormatVersionSchema = t.UnionEnum(['VERSION_1', 'VERSION_2'], {
  default: undefined,
})

export const StatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const SessionTagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const RowLevelPermissionTagDelimiterSchema = t.String({ maxLength: 10 })

export const SessionTagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const RowLevelPermissionTagRuleSchema = t.Object(
  {
    TagKey: t.Intersect([SessionTagKeySchema, t.Unknown()]),
    ColumnName: t.Intersect([StringSchema, t.Unknown()]),
    TagMultiValueDelimiter: t.Optional(
      t.Intersect([RowLevelPermissionTagDelimiterSchema, t.Unknown()]),
    ),
    MatchAllValue: t.Optional(t.Intersect([SessionTagValueSchema, t.Unknown()])),
  },
  { description: 'A set of rules associated with a tag.' },
)

export const RowLevelPermissionTagRuleListSchema = t.Array(RowLevelPermissionTagRuleSchema, {
  minItems: 1,
  maxItems: 50,
})

export const RowLevelPermissionTagRuleConfigurationSchema = t.Array(SessionTagKeySchema, {
  minItems: 1,
  maxItems: 50,
})

export const RowLevelPermissionTagRuleConfigurationListSchema = t.Array(
  RowLevelPermissionTagRuleConfigurationSchema,
  { minItems: 1, maxItems: 50 },
)

export const PrincipalListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 100 })

export const ColumnNameListSchema = t.Array(StringSchema, { minItems: 1 })

export const ColumnLevelPermissionRuleSchema = t.Object(
  {
    Principals: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
    ColumnNames: t.Optional(t.Intersect([ColumnNameListSchema, t.Unknown()])),
  },
  {
    description:
      'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
  },
)

export const CreateDataSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DomainSchema = t.String({ minLength: 1, maxLength: 64 })

export const AmazonElasticsearchParametersSchema = t.Object(
  { Domain: t.Intersect([DomainSchema, t.Unknown()]) },
  { description: 'The parameters for OpenSearch.' },
)

export const WorkGroupSchema = t.String({ minLength: 1, maxLength: 128 })

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const AthenaParametersSchema = t.Object(
  {
    WorkGroup: t.Optional(t.Intersect([WorkGroupSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Parameters for Amazon Athena.' },
)

export const HostSchema = t.String({ minLength: 1, maxLength: 256 })

export const PortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const DatabaseSchema = t.String({ minLength: 1, maxLength: 128 })

export const AuroraParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'Parameters for Amazon Aurora.' },
)

export const AuroraPostgreSqlParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'Parameters for Amazon Aurora PostgreSQL-Compatible Edition.' },
)

export const DataSetNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const AwsIotAnalyticsParametersSchema = t.Object(
  { DataSetName: t.Intersect([DataSetNameSchema, t.Unknown()]) },
  { description: 'The parameters for IoT Analytics.' },
)

export const SiteBaseUrlSchema = t.String({ minLength: 1, maxLength: 1024 })

export const JiraParametersSchema = t.Object(
  { SiteBaseUrl: t.Intersect([SiteBaseUrlSchema, t.Unknown()]) },
  { description: 'The parameters for Jira.' },
)

export const MariaDbParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for MariaDB.' },
)

export const MySqlParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for MySQL.' },
)

export const OracleParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for Oracle.' },
)

export const PostgreSqlParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for PostgreSQL.' },
)

export const CatalogSchema = t.String({ maxLength: 128 })

export const PrestoParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Catalog: t.Intersect([CatalogSchema, t.Unknown()]),
  },
  { description: 'The parameters for Presto.' },
)

export const InstanceIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const RdsParametersSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for Amazon RDS.' },
)

export const OptionalPortSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const ClusterIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const RedshiftParametersSchema = t.Object(
  {
    Host: t.Optional(t.Intersect([HostSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([OptionalPortSchema, t.Unknown()])),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
  },
  {
    description:
      'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
  },
)

export const S3BucketSchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3KeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const ManifestFileLocationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'Amazon S3 manifest file location.' },
)

export const S3ParametersSchema = t.Object(
  {
    ManifestFileLocation: t.Intersect([ManifestFileLocationSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'The parameters for S3.' },
)

export const ServiceNowParametersSchema = t.Object(
  { SiteBaseUrl: t.Intersect([SiteBaseUrlSchema, t.Unknown()]) },
  { description: 'The parameters for ServiceNow.' },
)

export const WarehouseSchema = t.String({ maxLength: 128 })

export const SnowflakeParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
    Warehouse: t.Intersect([WarehouseSchema, t.Unknown()]),
  },
  { description: 'The parameters for Snowflake.' },
)

export const SparkParametersSchema = t.Object(
  { Host: t.Intersect([HostSchema, t.Unknown()]), Port: t.Intersect([PortSchema, t.Unknown()]) },
  { description: 'The parameters for Spark.' },
)

export const SqlServerParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for SQL Server.' },
)

export const TeradataParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  { description: 'The parameters for Teradata.' },
)

export const QuerySchema = t.String({ minLength: 1, maxLength: 256 })

export const TwitterParametersSchema = t.Object(
  {
    Query: t.Intersect([QuerySchema, t.Unknown()]),
    MaxRows: t.Intersect([PositiveIntegerSchema, t.Unknown()]),
  },
  { description: 'The parameters for Twitter.' },
)

export const AmazonOpenSearchParametersSchema = t.Object(
  { Domain: t.Intersect([DomainSchema, t.Unknown()]) },
  { description: 'The parameters for OpenSearch.' },
)

export const ExasolParametersSchema = t.Object(
  { Host: t.Intersect([HostSchema, t.Unknown()]), Port: t.Intersect([PortSchema, t.Unknown()]) },
  { description: 'The required parameters for connecting to an Exasol data source.' },
)

export const SqlEndpointPathSchema = t.String({ minLength: 1, maxLength: 4096 })

export const DatabricksParametersSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    SqlEndpointPath: t.Intersect([SqlEndpointPathSchema, t.Unknown()]),
  },
  {
    description: 'The required parameters that are needed to connect to a Databricks data source.',
  },
)

export const UsernameSchema = t.String({ minLength: 1, maxLength: 64 })

export const PasswordSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DataSourceParametersSchema = t.Object(
  {
    AmazonElasticsearchParameters: t.Optional(
      t.Intersect([AmazonElasticsearchParametersSchema, t.Unknown()]),
    ),
    AthenaParameters: t.Optional(t.Intersect([AthenaParametersSchema, t.Unknown()])),
    AuroraParameters: t.Optional(t.Intersect([AuroraParametersSchema, t.Unknown()])),
    AuroraPostgreSqlParameters: t.Optional(
      t.Intersect([AuroraPostgreSqlParametersSchema, t.Unknown()]),
    ),
    AwsIotAnalyticsParameters: t.Optional(
      t.Intersect([AwsIotAnalyticsParametersSchema, t.Unknown()]),
    ),
    JiraParameters: t.Optional(t.Intersect([JiraParametersSchema, t.Unknown()])),
    MariaDbParameters: t.Optional(t.Intersect([MariaDbParametersSchema, t.Unknown()])),
    MySqlParameters: t.Optional(t.Intersect([MySqlParametersSchema, t.Unknown()])),
    OracleParameters: t.Optional(t.Intersect([OracleParametersSchema, t.Unknown()])),
    PostgreSqlParameters: t.Optional(t.Intersect([PostgreSqlParametersSchema, t.Unknown()])),
    PrestoParameters: t.Optional(t.Intersect([PrestoParametersSchema, t.Unknown()])),
    RdsParameters: t.Optional(t.Intersect([RdsParametersSchema, t.Unknown()])),
    RedshiftParameters: t.Optional(t.Intersect([RedshiftParametersSchema, t.Unknown()])),
    S3Parameters: t.Optional(t.Intersect([S3ParametersSchema, t.Unknown()])),
    ServiceNowParameters: t.Optional(t.Intersect([ServiceNowParametersSchema, t.Unknown()])),
    SnowflakeParameters: t.Optional(t.Intersect([SnowflakeParametersSchema, t.Unknown()])),
    SparkParameters: t.Optional(t.Intersect([SparkParametersSchema, t.Unknown()])),
    SqlServerParameters: t.Optional(t.Intersect([SqlServerParametersSchema, t.Unknown()])),
    TeradataParameters: t.Optional(t.Intersect([TeradataParametersSchema, t.Unknown()])),
    TwitterParameters: t.Optional(t.Intersect([TwitterParametersSchema, t.Unknown()])),
    AmazonOpenSearchParameters: t.Optional(
      t.Intersect([AmazonOpenSearchParametersSchema, t.Unknown()]),
    ),
    ExasolParameters: t.Optional(t.Intersect([ExasolParametersSchema, t.Unknown()])),
    DatabricksParameters: t.Optional(t.Intersect([DatabricksParametersSchema, t.Unknown()])),
  },
  {
    description:
      'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const DataSourceParametersListSchema = t.Array(DataSourceParametersSchema, {
  minItems: 1,
  maxItems: 50,
})

export const CredentialPairSchema = t.Object(
  {
    Username: t.Intersect([UsernameSchema, t.Unknown()]),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
    AlternateDataSourceParameters: t.Optional(
      t.Intersect([DataSourceParametersListSchema, t.Unknown()]),
    ),
  },
  { description: 'The combination of user name and password that are used as credentials.' },
)

export const CopySourceArnSchema = t.String({
  pattern: '^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource/.+',
})

export const SecretArnSchema = t.String({
  pattern: '^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+',
  minLength: 1,
  maxLength: 2048,
})

export const RestrictiveResourceIdSchema = t.String({
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 2048,
})

export const CreateFolderResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MemberTypeSchema = t.UnionEnum(['DASHBOARD', 'ANALYSIS', 'DATASET'], {
  default: undefined,
})

export const FolderMemberSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
    MemberType: t.Optional(t.Intersect([MemberTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.',
  },
)

export const CreateFolderMembershipResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderMember: t.Optional(t.Intersect([FolderMemberSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GroupNameSchema = t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 })

export const GroupDescriptionSchema = t.String({ minLength: 1, maxLength: 512 })

export const GroupSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GroupDescriptionSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
  },
)

export const CreateGroupResponseSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  },
  { description: 'The response object for this operation.' },
)

export const GroupMemberNameSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const GroupMemberSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MemberName: t.Optional(t.Intersect([GroupMemberNameSchema, t.Unknown()])),
  },
  {
    description:
      "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
  },
)

export const CreateGroupMembershipResponseSchema = t.Object({
  GroupMember: t.Optional(t.Intersect([GroupMemberSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const IAMPolicyAssignmentNameSchema = t.String({
  pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
  minLength: 1,
})

export const AssignmentStatusSchema = t.UnionEnum(['ENABLED', 'DRAFT', 'DISABLED'], {
  default: undefined,
})

export const IdentityNameSchema = t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 })

export const IdentityNameListSchema = t.Array(IdentityNameSchema)

export const IdentityMapSchema = t.Record(t.String(), IdentityNameListSchema)

export const CreateIAMPolicyAssignmentResponseSchema = t.Object({
  AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
  AssignmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
  PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Identities: t.Optional(t.Intersect([IdentityMapSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const ConcurrentUpdatingExceptionSchema = t.Unknown()

export const IngestionStatusSchema = t.UnionEnum(
  ['INITIALIZED', 'QUEUED', 'RUNNING', 'FAILED', 'COMPLETED', 'CANCELLED'],
  { default: undefined },
)

export const CreateIngestionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  IngestionId: t.Optional(t.Intersect([IngestionIdSchema, t.Unknown()])),
  IngestionStatus: t.Optional(t.Intersect([IngestionStatusSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const NamespaceStatusSchema = t.UnionEnum(
  ['CREATED', 'CREATING', 'DELETING', 'RETRYABLE_FAILURE', 'NON_RETRYABLE_FAILURE'],
  { default: undefined },
)

export const IdentityStoreSchema = t.Literal('QUICKSIGHT')

export const CreateNamespaceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
  CapacityRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([NamespaceStatusSchema, t.Unknown()])),
  IdentityStore: t.Optional(t.Intersect([IdentityStoreSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const CreateRefreshScheduleResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const RefreshIntervalSchema = t.UnionEnum(
  ['MINUTE15', 'MINUTE30', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY'],
  { default: undefined },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
  { default: undefined },
)

export const DayOfMonthSchema = t.String({
  pattern: '^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$',
  minLength: 1,
  maxLength: 17,
})

export const ScheduleRefreshOnEntitySchema = t.Object(
  {
    DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    DayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
  },
  { description: 'The refresh on entity for weekly or monthly schedules.' },
)

export const RefreshFrequencySchema = t.Object(
  {
    Interval: t.Intersect([RefreshIntervalSchema, t.Unknown()]),
    RefreshOnDay: t.Optional(t.Intersect([ScheduleRefreshOnEntitySchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeOfTheDay: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the interval between each scheduled refresh of a dataset.' },
)

export const IngestionTypeSchema = t.UnionEnum(['INCREMENTAL_REFRESH', 'FULL_REFRESH'], {
  description:
    'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
  default: undefined,
})

export const CreateTemplateResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TemplateSourceAnalysisSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    DataSetReferences: t.Intersect([DataSetReferenceListSchema, t.Unknown()]),
  },
  { description: 'The source analysis of the template.' },
)

export const TemplateSourceTemplateSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { description: 'The source template of the template.' },
)

export const ColumnSchemaSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GeographicRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The column schema.' },
)

export const ColumnSchemaListSchema = t.Array(ColumnSchemaSchema, { maxItems: 500 })

export const DataSetSchemaSchema = t.Object(
  { ColumnSchemaList: t.Optional(t.Intersect([ColumnSchemaListSchema, t.Unknown()])) },
  { description: 'Dataset schema.' },
)

export const ColumnGroupColumnSchemaSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description: 'A structure describing the name, data type, and geographic role of the columns.',
  },
)

export const ColumnGroupColumnSchemaListSchema = t.Array(ColumnGroupColumnSchemaSchema, {
  maxItems: 500,
})

export const ColumnGroupSchemaSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ColumnGroupColumnSchemaList: t.Optional(
      t.Intersect([ColumnGroupColumnSchemaListSchema, t.Unknown()]),
    ),
  },
  { description: 'The column group schema.' },
)

export const ColumnGroupSchemaListSchema = t.Array(ColumnGroupSchemaSchema, { maxItems: 500 })

export const DataSetConfigurationSchema = t.Object(
  {
    Placeholder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataSetSchema: t.Optional(t.Intersect([DataSetSchemaSchema, t.Unknown()])),
    ColumnGroupSchemaList: t.Optional(t.Intersect([ColumnGroupSchemaListSchema, t.Unknown()])),
  },
  { description: 'Dataset configuration.' },
)

export const DataSetConfigurationListSchema = t.Array(DataSetConfigurationSchema, { maxItems: 30 })

export const AliasNameSchema = t.String({
  pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
  minLength: 1,
  maxLength: 2048,
})

export const VersionNumberSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TemplateAliasSchema = t.Object(
  {
    AliasName: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TemplateVersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
  },
  { description: 'The template alias.' },
)

export const CreateTemplateAliasResponseSchema = t.Object({
  TemplateAlias: t.Optional(t.Intersect([TemplateAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateThemeResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ColorListSchema = t.Array(HexColorSchema, { maxItems: 100 })

export const DataColorPaletteSchema = t.Object(
  {
    Colors: t.Optional(t.Intersect([ColorListSchema, t.Unknown()])),
    MinMaxGradient: t.Optional(t.Intersect([ColorListSchema, t.Unknown()])),
    EmptyFillColor: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  {
    description:
      'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
  },
)

export const UIColorPaletteSchema = t.Object(
  {
    PrimaryForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    PrimaryBackground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    SecondaryForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    SecondaryBackground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Accent: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    AccentForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Danger: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    DangerForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    WarningForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Success: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    SuccessForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Dimension: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    DimensionForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    Measure: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
    MeasureForeground: t.Optional(t.Intersect([HexColorSchema, t.Unknown()])),
  },
  {
    description:
      'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
  },
)

export const BorderStyleSchema = t.Object(
  { Show: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The display options for tile borders for visuals.' },
)

export const TileStyleSchema = t.Object(
  { Border: t.Optional(t.Intersect([BorderStyleSchema, t.Unknown()])) },
  { description: 'Display options related to tiles on a sheet.' },
)

export const GutterStyleSchema = t.Object(
  { Show: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The display options for gutter spacing between tiles on a sheet.' },
)

export const MarginStyleSchema = t.Object(
  { Show: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The display options for margins around the outside edge of sheets.' },
)

export const TileLayoutStyleSchema = t.Object(
  {
    Gutter: t.Optional(t.Intersect([GutterStyleSchema, t.Unknown()])),
    Margin: t.Optional(t.Intersect([MarginStyleSchema, t.Unknown()])),
  },
  { description: 'The display options for the layout of tiles on a sheet.' },
)

export const SheetStyleSchema = t.Object(
  {
    Tile: t.Optional(t.Intersect([TileStyleSchema, t.Unknown()])),
    TileLayout: t.Optional(t.Intersect([TileLayoutStyleSchema, t.Unknown()])),
  },
  { description: 'The theme display options for sheets. ' },
)

export const FontSchema = t.Object(
  { FontFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Determines the font settings.' },
)

export const FontListSchema = t.Array(FontSchema, { maxItems: 5 })

export const TypographySchema = t.Object(
  { FontFamilies: t.Optional(t.Intersect([FontListSchema, t.Unknown()])) },
  { description: 'Determines the typography options.' },
)

export const ThemeAliasSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AliasName: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
    ThemeVersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
  },
  { description: 'An alias for a theme.' },
)

export const CreateThemeAliasResponseSchema = t.Object({
  ThemeAlias: t.Optional(t.Intersect([ThemeAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteAccountCustomizationResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteAccountSubscriptionResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteAnalysisResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  DeletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteDashboardResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteDataSetRefreshPropertiesResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteDataSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteFolderResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteFolderMembershipResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteGroupResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteGroupMembershipResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteIAMPolicyAssignmentResponseSchema = t.Object({
  AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteNamespaceResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteRefreshScheduleResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DeleteTemplateResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteTemplateAliasResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  AliasName: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteThemeResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
})

export const DeleteThemeAliasResponseSchema = t.Object({
  AliasName: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
})

export const DeleteUserResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DeleteUserByPrincipalIdResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DescribeAccountCustomizationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
  AccountCustomization: t.Optional(t.Intersect([AccountCustomizationSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const EditionSchema = t.UnionEnum(['STANDARD', 'ENTERPRISE', 'ENTERPRISE_AND_Q'], {
  default: undefined,
})

export const AccountSettingsSchema = t.Object(
  {
    AccountName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Edition: t.Optional(t.Intersect([EditionSchema, t.Unknown()])),
    DefaultNamespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    NotificationEmail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicSharingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TerminationProtectionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description: 'The Amazon QuickSight settings associated with your Amazon Web Services account.',
  },
)

export const DescribeAccountSettingsResponseSchema = t.Object({
  AccountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const AccountInfoSchema = t.Object(
  {
    AccountName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Edition: t.Optional(t.Intersect([EditionSchema, t.Unknown()])),
    NotificationEmail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountSubscriptionStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
  },
)

export const DescribeAccountSubscriptionResponseSchema = t.Object({
  AccountInfo: t.Optional(t.Intersect([AccountInfoSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AnalysisNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const AnalysisErrorTypeSchema = t.UnionEnum(
  [
    'ACCESS_DENIED',
    'SOURCE_NOT_FOUND',
    'DATA_SET_NOT_FOUND',
    'INTERNAL_FAILURE',
    'PARAMETER_VALUE_INCOMPATIBLE',
    'PARAMETER_TYPE_INVALID',
    'PARAMETER_NOT_FOUND',
    'COLUMN_TYPE_MISMATCH',
    'COLUMN_GEOGRAPHIC_ROLE_MISMATCH',
    'COLUMN_REPLACEMENT_MISSING',
  ],
  { default: undefined },
)

export const EntitySchema = t.Object(
  { Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'An object, structure, or sub-structure of an analysis, template, or dashboard.' },
)

export const EntityListSchema = t.Array(EntitySchema, { maxItems: 200 })

export const AnalysisErrorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([AnalysisErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ViolatedEntities: t.Optional(t.Intersect([EntityListSchema, t.Unknown()])),
  },
  { description: 'Analysis error.' },
)

export const AnalysisErrorListSchema = t.Array(AnalysisErrorSchema, { minItems: 1 })

export const DataSetArnsListSchema = t.Array(ArnSchema, { maxItems: 100 })

export const SheetSchema = t.Object(
  {
    SheetId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SheetNameSchema, t.Unknown()])),
  },
  {
    description:
      'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
  },
)

export const SheetListSchema = t.Array(SheetSchema, { maxItems: 20 })

export const AnalysisSchema = t.Object(
  {
    AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AnalysisNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([AnalysisErrorListSchema, t.Unknown()])),
    DataSetArns: t.Optional(t.Intersect([DataSetArnsListSchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Sheets: t.Optional(t.Intersect([SheetListSchema, t.Unknown()])),
  },
  { description: 'Metadata structure for an analysis in Amazon QuickSight' },
)

export const DescribeAnalysisResponseSchema = t.Object({
  Analysis: t.Optional(t.Intersect([AnalysisSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AnalysisDefinitionSchema = t.Object(
  {
    DataSetIdentifierDeclarations: t.Intersect([
      DataSetIdentifierDeclarationListSchema,
      t.Unknown(),
    ]),
    Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
    CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
    ParameterDeclarations: t.Optional(t.Intersect([ParameterDeclarationListSchema, t.Unknown()])),
    FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
    ColumnConfigurations: t.Optional(t.Intersect([ColumnConfigurationListSchema, t.Unknown()])),
    AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
  },
  { description: 'The definition of an analysis.' },
)

export const DescribeAnalysisDefinitionResponseSchema = t.Object({
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([AnalysisNameSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([AnalysisErrorListSchema, t.Unknown()])),
  ResourceStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([AnalysisDefinitionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResourcePermissionListSchema = t.Array(ResourcePermissionSchema, {
  minItems: 1,
  maxItems: 64,
})

export const DescribeAnalysisPermissionsResponseSchema = t.Object({
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  AnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DashboardErrorTypeSchema = t.UnionEnum(
  [
    'ACCESS_DENIED',
    'SOURCE_NOT_FOUND',
    'DATA_SET_NOT_FOUND',
    'INTERNAL_FAILURE',
    'PARAMETER_VALUE_INCOMPATIBLE',
    'PARAMETER_TYPE_INVALID',
    'PARAMETER_NOT_FOUND',
    'COLUMN_TYPE_MISMATCH',
    'COLUMN_GEOGRAPHIC_ROLE_MISMATCH',
    'COLUMN_REPLACEMENT_MISSING',
  ],
  { default: undefined },
)

export const DashboardErrorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([DashboardErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ViolatedEntities: t.Optional(t.Intersect([EntityListSchema, t.Unknown()])),
  },
  { description: 'Dashboard error.' },
)

export const DashboardErrorListSchema = t.Array(DashboardErrorSchema, { minItems: 1 })

export const VersionDescriptionSchema = t.String({ minLength: 1, maxLength: 512 })

export const DashboardVersionSchema = t.Object(
  {
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([DashboardErrorListSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SourceEntityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataSetArns: t.Optional(t.Intersect([DataSetArnsListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Sheets: t.Optional(t.Intersect([SheetListSchema, t.Unknown()])),
  },
  { description: 'Dashboard version.' },
)

export const DashboardSchema = t.Object(
  {
    DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DashboardNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([DashboardVersionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastPublishedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Dashboard.' },
)

export const DescribeDashboardResponseSchema = t.Object({
  Dashboard: t.Optional(t.Intersect([DashboardSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardVersionDefinitionSchema = t.Object(
  {
    DataSetIdentifierDeclarations: t.Intersect([
      DataSetIdentifierDeclarationListSchema,
      t.Unknown(),
    ]),
    Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
    CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
    ParameterDeclarations: t.Optional(t.Intersect([ParameterDeclarationListSchema, t.Unknown()])),
    FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
    ColumnConfigurations: t.Optional(t.Intersect([ColumnConfigurationListSchema, t.Unknown()])),
    AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
  },
  { description: 'The contents of a dashboard.' },
)

export const DashboardPublishOptionsSchema = t.Object(
  {
    AdHocFilteringOption: t.Optional(t.Intersect([AdHocFilteringOptionSchema, t.Unknown()])),
    ExportToCSVOption: t.Optional(t.Intersect([ExportToCSVOptionSchema, t.Unknown()])),
    SheetControlsOption: t.Optional(t.Intersect([SheetControlsOptionSchema, t.Unknown()])),
    VisualPublishOptions: t.Optional(
      t.Intersect([DashboardVisualPublishOptionsSchema, t.Unknown()]),
    ),
    SheetLayoutElementMaximizationOption: t.Optional(
      t.Intersect([SheetLayoutElementMaximizationOptionSchema, t.Unknown()]),
    ),
    VisualMenuOption: t.Optional(t.Intersect([VisualMenuOptionSchema, t.Unknown()])),
    VisualAxisSortOption: t.Optional(t.Intersect([VisualAxisSortOptionSchema, t.Unknown()])),
    ExportWithHiddenFieldsOption: t.Optional(
      t.Intersect([ExportWithHiddenFieldsOptionSchema, t.Unknown()]),
    ),
    DataPointDrillUpDownOption: t.Optional(
      t.Intersect([DataPointDrillUpDownOptionSchema, t.Unknown()]),
    ),
    DataPointMenuLabelOption: t.Optional(
      t.Intersect([DataPointMenuLabelOptionSchema, t.Unknown()]),
    ),
    DataPointTooltipOption: t.Optional(t.Intersect([DataPointTooltipOptionSchema, t.Unknown()])),
  },
  { description: 'Dashboard publish options.' },
)

export const DescribeDashboardDefinitionResponseSchema = t.Object({
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([DashboardErrorListSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([DashboardNameSchema, t.Unknown()])),
  ResourceStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([DashboardVersionDefinitionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashboardPublishOptions: t.Optional(t.Intersect([DashboardPublishOptionsSchema, t.Unknown()])),
})

export const LinkSharingConfigurationSchema = t.Object(
  { Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])) },
  {
    description:
      'A structure that contains the configuration of a shareable link to the dashboard.',
  },
)

export const DescribeDashboardPermissionsResponseSchema = t.Object({
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  DashboardArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LinkSharingConfiguration: t.Optional(t.Intersect([LinkSharingConfigurationSchema, t.Unknown()])),
})

export const ResourceNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const PhysicalTableMapSchema = t.Record(t.String(), PhysicalTableSchema, {
  minProperties: 0,
  maxProperties: 32,
})

export const LogicalTableMapSchema = t.Record(t.String(), LogicalTableSchema, {
  minProperties: 1,
  maxProperties: 64,
})

export const OutputColumnSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ColumnDescriptiveTextSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ColumnDataTypeSchema, t.Unknown()])),
  },
  { description: 'Output column.' },
)

export const OutputColumnListSchema = t.Array(OutputColumnSchema)

export const DataSetImportModeSchema = t.UnionEnum(['SPICE', 'DIRECT_QUERY'], {
  default: undefined,
})

export const ColumnGroupListSchema = t.Array(ColumnGroupSchema, { minItems: 1, maxItems: 8 })

export const FieldFolderMapSchema = t.Record(t.String(), FieldFolderSchema)

export const RowLevelPermissionDataSetSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    PermissionPolicy: t.Intersect([RowLevelPermissionPolicySchema, t.Unknown()]),
    FormatVersion: t.Optional(t.Intersect([RowLevelPermissionFormatVersionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
  },
)

export const RowLevelPermissionTagConfigurationSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    TagRules: t.Intersect([RowLevelPermissionTagRuleListSchema, t.Unknown()]),
    TagRuleConfigurations: t.Optional(
      t.Intersect([RowLevelPermissionTagRuleConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of tags on a dataset to set row-level security. ' },
)

export const ColumnLevelPermissionRuleListSchema = t.Array(ColumnLevelPermissionRuleSchema, {
  minItems: 1,
})

export const DataSetUsageConfigurationSchema = t.Object(
  {
    DisableUseAsDirectQuerySource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisableUseAsImportedSource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The usage configuration to apply to child datasets that reference this dataset as a source.',
  },
)

export const DataSetSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PhysicalTableMap: t.Optional(t.Intersect([PhysicalTableMapSchema, t.Unknown()])),
    LogicalTableMap: t.Optional(t.Intersect([LogicalTableMapSchema, t.Unknown()])),
    OutputColumns: t.Optional(t.Intersect([OutputColumnListSchema, t.Unknown()])),
    ImportMode: t.Optional(t.Intersect([DataSetImportModeSchema, t.Unknown()])),
    ConsumedSpiceCapacityInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ColumnGroups: t.Optional(t.Intersect([ColumnGroupListSchema, t.Unknown()])),
    FieldFolders: t.Optional(t.Intersect([FieldFolderMapSchema, t.Unknown()])),
    RowLevelPermissionDataSet: t.Optional(
      t.Intersect([RowLevelPermissionDataSetSchema, t.Unknown()]),
    ),
    RowLevelPermissionTagConfiguration: t.Optional(
      t.Intersect([RowLevelPermissionTagConfigurationSchema, t.Unknown()]),
    ),
    ColumnLevelPermissionRules: t.Optional(
      t.Intersect([ColumnLevelPermissionRuleListSchema, t.Unknown()]),
    ),
    DataSetUsageConfiguration: t.Optional(
      t.Intersect([DataSetUsageConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Dataset.' },
)

export const DescribeDataSetResponseSchema = t.Object({
  DataSet: t.Optional(t.Intersect([DataSetSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DescribeDataSetPermissionsResponseSchema = t.Object({
  DataSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const PositiveLongSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LookbackWindowSizeUnitSchema = t.UnionEnum(['HOUR', 'DAY', 'WEEK'], {
  default: undefined,
})

export const LookbackWindowSchema = t.Object(
  {
    ColumnName: t.Intersect([StringSchema, t.Unknown()]),
    Size: t.Intersect([PositiveLongSchema, t.Unknown()]),
    SizeUnit: t.Intersect([LookbackWindowSizeUnitSchema, t.Unknown()]),
  },
  { description: 'The lookback window setup of an incremental refresh configuration.' },
)

export const IncrementalRefreshSchema = t.Object(
  { LookbackWindow: t.Intersect([LookbackWindowSchema, t.Unknown()]) },
  { description: 'The incremental refresh configuration for a dataset.' },
)

export const RefreshConfigurationSchema = t.Object(
  { IncrementalRefresh: t.Intersect([IncrementalRefreshSchema, t.Unknown()]) },
  { description: 'The refresh configuration of a dataset.' },
)

export const DataSetRefreshPropertiesSchema = t.Object(
  { RefreshConfiguration: t.Intersect([RefreshConfigurationSchema, t.Unknown()]) },
  { description: 'The refresh properties of a dataset.' },
)

export const DescribeDataSetRefreshPropertiesResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  DataSetRefreshProperties: t.Optional(t.Intersect([DataSetRefreshPropertiesSchema, t.Unknown()])),
})

export const DataSourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const VpcConnectionPropertiesSchema = t.Object(
  { VpcConnectionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { description: 'VPC connection properties.' },
)

export const SslPropertiesSchema = t.Object(
  { DisableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
  },
)

export const DataSourceErrorInfoTypeSchema = t.UnionEnum(
  [
    'ACCESS_DENIED',
    'COPY_SOURCE_NOT_FOUND',
    'TIMEOUT',
    'ENGINE_VERSION_NOT_SUPPORTED',
    'UNKNOWN_HOST',
    'GENERIC_SQL_FAILURE',
    'CONFLICT',
    'UNKNOWN',
  ],
  { default: undefined },
)

export const DataSourceErrorInfoSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([DataSourceErrorInfoTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Error information for the data source creation or update.' },
)

export const DataSourceSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataSourceParameters: t.Optional(t.Intersect([DataSourceParametersSchema, t.Unknown()])),
    AlternateDataSourceParameters: t.Optional(
      t.Intersect([DataSourceParametersListSchema, t.Unknown()]),
    ),
    VpcConnectionProperties: t.Optional(t.Intersect([VpcConnectionPropertiesSchema, t.Unknown()])),
    SslProperties: t.Optional(t.Intersect([SslPropertiesSchema, t.Unknown()])),
    ErrorInfo: t.Optional(t.Intersect([DataSourceErrorInfoSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  },
  { description: 'The structure of a data source.' },
)

export const DescribeDataSourceResponseSchema = t.Object({
  DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DescribeDataSourcePermissionsResponseSchema = t.Object({
  DataSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const FolderNameSchema = t.String({ minLength: 1, maxLength: 200 })

export const FolderTypeSchema = t.Literal('SHARED')

export const PathSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 10 })

export const FolderSchema = t.Object(
  {
    FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([FolderNameSchema, t.Unknown()])),
    FolderType: t.Optional(t.Intersect([FolderTypeSchema, t.Unknown()])),
    FolderPath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A folder in Amazon QuickSight.' },
)

export const DescribeFolderResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Folder: t.Optional(t.Intersect([FolderSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFolderPermissionsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFolderResolvedPermissionsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DescribeGroupMembershipResponseSchema = t.Object({
  GroupMember: t.Optional(GroupMemberSchema),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const IAMPolicyAssignmentSchema = t.Object(
  {
    AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    AssignmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
    PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Identities: t.Optional(t.Intersect([IdentityMapSchema, t.Unknown()])),
    AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
  },
  { description: 'An Identity and Access Management (IAM) policy assignment.' },
)

export const DescribeIAMPolicyAssignmentResponseSchema = t.Object({
  IAMPolicyAssignment: t.Optional(t.Intersect([IAMPolicyAssignmentSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const IngestionErrorTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ErrorInfoSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([IngestionErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Error information for the SPICE ingestion of a dataset.' },
)

export const RowInfoSchema = t.Object(
  {
    RowsIngested: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RowsDropped: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TotalRowsInDataset: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Information about rows for a data set SPICE ingestion.' },
)

export const QueueInfoSchema = t.Object(
  {
    WaitingOnIngestion: t.Intersect([StringSchema, t.Unknown()]),
    QueuedIngestion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Information about a queued dataset SPICE ingestion.' },
)

export const IngestionRequestSourceSchema = t.UnionEnum(['MANUAL', 'SCHEDULED'], {
  default: undefined,
})

export const IngestionRequestTypeSchema = t.UnionEnum(
  ['INITIAL_INGESTION', 'EDIT', 'INCREMENTAL_REFRESH', 'FULL_REFRESH'],
  {
    description:
      'This defines the type of ingestion request. This is returned as part of create ingestion response.',
    default: undefined,
  },
)

export const IngestionSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    IngestionId: t.Optional(t.Intersect([IngestionIdSchema, t.Unknown()])),
    IngestionStatus: t.Intersect([IngestionStatusSchema, t.Unknown()]),
    ErrorInfo: t.Optional(t.Intersect([ErrorInfoSchema, t.Unknown()])),
    RowInfo: t.Optional(RowInfoSchema),
    QueueInfo: t.Optional(QueueInfoSchema),
    CreatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    IngestionTimeInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    IngestionSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RequestSource: t.Optional(t.Intersect([IngestionRequestSourceSchema, t.Unknown()])),
    RequestType: t.Optional(t.Intersect([IngestionRequestTypeSchema, t.Unknown()])),
  },
  { description: 'Information about the SPICE ingestion for a dataset.' },
)

export const DescribeIngestionResponseSchema = t.Object({
  Ingestion: t.Optional(t.Intersect([IngestionSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const IpRestrictionRuleDescriptionSchema = t.String({ minLength: 0, maxLength: 150 })

export const IpRestrictionRuleMapSchema = t.Record(t.String(), IpRestrictionRuleDescriptionSchema)

export const NullableBooleanSchema = t.Boolean()

export const DescribeIpRestrictionResponseSchema = t.Object({
  AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  IpRestrictionRuleMap: t.Optional(t.Intersect([IpRestrictionRuleMapSchema, t.Unknown()])),
  Enabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const NamespaceErrorTypeSchema = t.UnionEnum(
  ['PERMISSION_DENIED', 'INTERNAL_SERVICE_ERROR'],
  { default: undefined },
)

export const NamespaceErrorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NamespaceErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Errors that occur during namespace creation.' },
)

export const NamespaceInfoV2Schema = t.Object(
  {
    Name: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CapacityRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationStatus: t.Optional(t.Intersect([NamespaceStatusSchema, t.Unknown()])),
    IdentityStore: t.Optional(t.Intersect([IdentityStoreSchema, t.Unknown()])),
    NamespaceError: t.Optional(t.Intersect([NamespaceErrorSchema, t.Unknown()])),
  },
  { description: 'The error type.' },
)

export const DescribeNamespaceResponseSchema = t.Object({
  Namespace: t.Optional(t.Intersect([NamespaceInfoV2Schema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RefreshScheduleSchema = t.Object(
  {
    ScheduleId: t.Intersect([StringSchema, t.Unknown()]),
    ScheduleFrequency: t.Intersect([RefreshFrequencySchema, t.Unknown()]),
    StartAfterDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RefreshType: t.Intersect([IngestionTypeSchema, t.Unknown()]),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The refresh schedule of a dataset.' },
)

export const DescribeRefreshScheduleResponseSchema = t.Object({
  RefreshSchedule: t.Optional(t.Intersect([RefreshScheduleSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TemplateNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const TemplateErrorTypeSchema = t.UnionEnum(
  ['SOURCE_NOT_FOUND', 'DATA_SET_NOT_FOUND', 'INTERNAL_FAILURE', 'ACCESS_DENIED'],
  { default: undefined },
)

export const TemplateErrorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([TemplateErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ViolatedEntities: t.Optional(t.Intersect([EntityListSchema, t.Unknown()])),
  },
  { description: 'List of errors that occurred when the template version creation failed.' },
)

export const TemplateErrorListSchema = t.Array(TemplateErrorSchema, { minItems: 1 })

export const TemplateVersionSchema = t.Object(
  {
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([TemplateErrorListSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    DataSetConfigurations: t.Optional(t.Intersect([DataSetConfigurationListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    SourceEntityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Sheets: t.Optional(t.Intersect([SheetListSchema, t.Unknown()])),
  },
  { description: 'A version of a template.' },
)

export const TemplateSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([TemplateVersionSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
  },
)

export const DescribeTemplateResponseSchema = t.Object({
  Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeTemplateAliasResponseSchema = t.Object({
  TemplateAlias: t.Optional(t.Intersect([TemplateAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TemplateVersionDefinitionSchema = t.Object(
  {
    DataSetConfigurations: t.Intersect([DataSetConfigurationListSchema, t.Unknown()]),
    Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
    CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
    ParameterDeclarations: t.Optional(t.Intersect([ParameterDeclarationListSchema, t.Unknown()])),
    FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
    ColumnConfigurations: t.Optional(t.Intersect([ColumnConfigurationListSchema, t.Unknown()])),
    AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
  },
  { description: 'The detailed definition of a template.' },
)

export const DescribeTemplateDefinitionResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([TemplateErrorListSchema, t.Unknown()])),
  ResourceStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([TemplateVersionDefinitionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeTemplatePermissionsResponseSchema = t.Object({
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  TemplateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const ThemeNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ThemeConfigurationSchema = t.Object(
  {
    DataColorPalette: t.Optional(t.Intersect([DataColorPaletteSchema, t.Unknown()])),
    UIColorPalette: t.Optional(t.Intersect([UIColorPaletteSchema, t.Unknown()])),
    Sheet: t.Optional(t.Intersect([SheetStyleSchema, t.Unknown()])),
    Typography: t.Optional(TypographySchema),
  },
  {
    description:
      'The theme configuration. This configuration contains all of the display properties for a theme.',
  },
)

export const ThemeErrorTypeSchema = t.Literal('INTERNAL_FAILURE')

export const ThemeErrorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ThemeErrorTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Theme error.' },
)

export const ThemeErrorListSchema = t.Array(ThemeErrorSchema, { minItems: 1 })

export const ThemeVersionSchema = t.Object(
  {
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    BaseThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ThemeConfigurationSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([ThemeErrorListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  },
  { description: 'A version of a theme.' },
)

export const ThemeTypeSchema = t.UnionEnum(['QUICKSIGHT', 'CUSTOM', 'ALL'], { default: undefined })

export const ThemeSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ThemeNameSchema, t.Unknown()])),
    ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Version: t.Optional(ThemeVersionSchema),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ThemeTypeSchema, t.Unknown()])),
  },
  { description: 'Summary information about a theme.' },
)

export const DescribeThemeResponseSchema = t.Object({
  Theme: t.Optional(t.Intersect([ThemeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeThemeAliasResponseSchema = t.Object({
  ThemeAlias: t.Optional(t.Intersect([ThemeAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeThemePermissionsResponseSchema = t.Object({
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UserNameSchema = t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 })

export const UserRoleSchema = t.UnionEnum(
  ['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'],
  { default: undefined },
)

export const IdentityTypeSchema = t.UnionEnum(['IAM', 'QUICKSIGHT'], { default: undefined })

export const RoleNameSchema = t.String({
  pattern: '^[a-zA-Z0-9+=,.@_-]+$',
  minLength: 1,
  maxLength: 64,
})

export const UserSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([UserRoleSchema, t.Unknown()])),
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomPermissionsName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    ExternalLoginFederationProviderType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalLoginFederationProviderUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalLoginId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A registered user of Amazon QuickSight. ' },
)

export const DescribeUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const EmbeddingUrlSchema = t.String()

export const GenerateEmbedUrlForAnonymousUserResponseSchema = t.Object({
  EmbedUrl: t.Intersect([EmbeddingUrlSchema, t.Unknown()]),
  Status: t.Intersect([StatusCodeSchema, t.Unknown()]),
  RequestId: t.Intersect([StringSchema, t.Unknown()]),
  AnonymousUserArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const SessionTagSchema = t.Object(
  {
    Key: t.Intersect([SessionTagKeySchema, t.Unknown()]),
    Value: t.Intersect([SessionTagValueSchema, t.Unknown()]),
  },
  { description: 'The key-value pair used for the row-level security tags feature.' },
)

export const AnonymousUserDashboardEmbeddingConfigurationSchema = t.Object(
  { InitialDashboardId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]) },
  { description: 'Information about the dashboard that you want to embed.' },
)

export const DashboardVisualIdSchema = t.Object(
  {
    DashboardId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    SheetId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    VisualId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
  },
  {
    description:
      "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
  },
)

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = t.Object(
  { InitialDashboardVisualId: t.Intersect([DashboardVisualIdSchema, t.Unknown()]) },
  {
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  },
)

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = t.Object(
  { InitialTopicId: t.Intersect([RestrictiveResourceIdSchema, t.Unknown()]) },
  { description: 'The settings that you want to use with the Q search bar.' },
)

export const SessionLifetimeInMinutesInvalidExceptionSchema = t.Unknown()

export const UnsupportedPricingPlanExceptionSchema = t.Unknown()

export const GenerateEmbedUrlForRegisteredUserResponseSchema = t.Object({
  EmbedUrl: t.Intersect([EmbeddingUrlSchema, t.Unknown()]),
  Status: t.Intersect([StatusCodeSchema, t.Unknown()]),
  RequestId: t.Intersect([StringSchema, t.Unknown()]),
})

export const StatePersistenceConfigurationsSchema = t.Object(
  { Enabled: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'The state perssitence configuration of an embedded dashboard.' },
)

export const RegisteredUserDashboardFeatureConfigurationsSchema = t.Object(
  {
    StatePersistence: t.Optional(t.Intersect([StatePersistenceConfigurationsSchema, t.Unknown()])),
  },
  { description: 'The feature configuration for an embedded dashboard.' },
)

export const RegisteredUserDashboardEmbeddingConfigurationSchema = t.Object(
  {
    InitialDashboardId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    FeatureConfigurations: t.Optional(
      t.Intersect([RegisteredUserDashboardFeatureConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the dashboard you want to embed.' },
)

export const EntryPathSchema = t.String({ minLength: 1, maxLength: 1000 })

export const RegisteredUserConsoleFeatureConfigurationsSchema = t.Object(
  {
    StatePersistence: t.Optional(t.Intersect([StatePersistenceConfigurationsSchema, t.Unknown()])),
  },
  { description: 'The feature configurations of an embedded Amazon QuickSight console.' },
)

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = t.Object(
  {
    InitialPath: t.Optional(t.Intersect([EntryPathSchema, t.Unknown()])),
    FeatureConfigurations: t.Optional(
      t.Intersect([RegisteredUserConsoleFeatureConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the Amazon QuickSight console that you want to embed.' },
)

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = t.Object(
  { InitialTopicId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])) },
  { description: 'Information about the Q search bar embedding experience.' },
)

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = t.Object(
  { InitialDashboardVisualId: t.Intersect([DashboardVisualIdSchema, t.Unknown()]) },
  {
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  },
)

export const QuickSightUserNotFoundExceptionSchema = t.Unknown()

export const GetDashboardEmbedUrlResponseSchema = t.Object(
  {
    EmbedUrl: t.Optional(t.Intersect([EmbeddingUrlSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Output returned from the <code>GetDashboardEmbedUrl</code> operation.' },
)

export const DomainNotWhitelistedExceptionSchema = t.Unknown()

export const IdentityTypeNotSupportedExceptionSchema = t.Unknown()

export const GetSessionEmbedUrlResponseSchema = t.Object({
  EmbedUrl: t.Optional(t.Intersect([EmbeddingUrlSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AnalysisSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AnalysisNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The summary metadata that describes an analysis.' },
)

export const AnalysisSummaryListSchema = t.Array(AnalysisSummarySchema, { maxItems: 100 })

export const ListAnalysesResponseSchema = t.Object({
  AnalysisSummaryList: t.Optional(t.Intersect([AnalysisSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardVersionSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    SourceEntityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
  },
  { description: 'Dashboard version summary.' },
)

export const DashboardVersionSummaryListSchema = t.Array(DashboardVersionSummarySchema, {
  maxItems: 100,
})

export const ListDashboardVersionsResponseSchema = t.Object({
  DashboardVersionSummaryList: t.Optional(
    t.Intersect([DashboardVersionSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DashboardNameSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PublishedVersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    LastPublishedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Dashboard summary.' },
)

export const DashboardSummaryListSchema = t.Array(DashboardSummarySchema, { maxItems: 100 })

export const ListDashboardsResponseSchema = t.Object({
  DashboardSummaryList: t.Optional(t.Intersect([DashboardSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DataSetSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImportMode: t.Optional(t.Intersect([DataSetImportModeSchema, t.Unknown()])),
    RowLevelPermissionDataSet: t.Optional(
      t.Intersect([RowLevelPermissionDataSetSchema, t.Unknown()]),
    ),
    RowLevelPermissionTagConfigurationApplied: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
    ColumnLevelPermissionRulesApplied: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Dataset summary.' },
)

export const DataSetSummaryListSchema = t.Array(DataSetSummarySchema)

export const ListDataSetsResponseSchema = t.Object({
  DataSetSummaries: t.Optional(t.Intersect([DataSetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const DataSourceListSchema = t.Array(DataSourceSchema)

export const ListDataSourcesResponseSchema = t.Object({
  DataSources: t.Optional(t.Intersect([DataSourceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const MemberIdArnPairSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
    MemberArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description: 'An object that consists of a member Amazon Resource Name (ARN) and a member ID.',
  },
)

export const FolderMemberListSchema = t.Array(MemberIdArnPairSchema, { maxItems: 100 })

export const ListFolderMembersResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderMemberList: t.Optional(t.Intersect([FolderMemberListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FolderSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([FolderNameSchema, t.Unknown()])),
    FolderType: t.Optional(t.Intersect([FolderTypeSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of information about an existing Amazon QuickSight folder. ' },
)

export const FolderSummaryListSchema = t.Array(FolderSummarySchema, { maxItems: 100 })

export const ListFoldersResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderSummaryList: t.Optional(t.Intersect([FolderSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GroupMemberListSchema = t.Array(GroupMemberSchema)

export const ListGroupMembershipsResponseSchema = t.Object({
  GroupMemberList: t.Optional(t.Intersect([GroupMemberListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const GroupListSchema = t.Array(GroupSchema)

export const ListGroupsResponseSchema = t.Object({
  GroupList: t.Optional(t.Intersect([GroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const IAMPolicyAssignmentSummarySchema = t.Object(
  {
    AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
    AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
  },
  { description: 'IAM policy assignment summary.' },
)

export const IAMPolicyAssignmentSummaryListSchema = t.Array(IAMPolicyAssignmentSummarySchema)

export const ListIAMPolicyAssignmentsResponseSchema = t.Object({
  IAMPolicyAssignments: t.Optional(
    t.Intersect([IAMPolicyAssignmentSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const ActiveIAMPolicyAssignmentSchema = t.Object(
  {
    AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
    PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The active Identity and Access Management (IAM) policy assignment.' },
)

export const ActiveIAMPolicyAssignmentListSchema = t.Array(ActiveIAMPolicyAssignmentSchema)

export const ListIAMPolicyAssignmentsForUserResponseSchema = t.Object({
  ActiveAssignments: t.Optional(t.Intersect([ActiveIAMPolicyAssignmentListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const IngestionsSchema = t.Array(IngestionSchema)

export const ListIngestionsResponseSchema = t.Object({
  Ingestions: t.Optional(t.Intersect([IngestionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const NamespacesSchema = t.Array(NamespaceInfoV2Schema)

export const ListNamespacesResponseSchema = t.Object({
  Namespaces: t.Optional(t.Intersect([NamespacesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RefreshSchedulesSchema = t.Array(t.Intersect([RefreshScheduleSchema, t.Unknown()]))

export const ListRefreshSchedulesResponseSchema = t.Object({
  RefreshSchedules: t.Optional(t.Intersect([RefreshSchedulesSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const TemplateAliasListSchema = t.Array(TemplateAliasSchema, { maxItems: 100 })

export const ListTemplateAliasesResponseSchema = t.Object({
  TemplateAliasList: t.Optional(t.Intersect([TemplateAliasListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TemplateVersionSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
  },
  { description: 'The template version.' },
)

export const TemplateVersionSummaryListSchema = t.Array(TemplateVersionSummarySchema, {
  maxItems: 100,
})

export const ListTemplateVersionsResponseSchema = t.Object({
  TemplateVersionSummaryList: t.Optional(
    t.Intersect([TemplateVersionSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TemplateSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    LatestVersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The template summary.' },
)

export const TemplateSummaryListSchema = t.Array(TemplateSummarySchema, { maxItems: 100 })

export const ListTemplatesResponseSchema = t.Object({
  TemplateSummaryList: t.Optional(t.Intersect([TemplateSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ThemeAliasListSchema = t.Array(ThemeAliasSchema, { maxItems: 100 })

export const ListThemeAliasesResponseSchema = t.Object({
  ThemeAliasList: t.Optional(t.Intersect([ThemeAliasListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ThemeVersionSummarySchema = t.Object(
  {
    VersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  },
  { description: 'The theme version.' },
)

export const ThemeVersionSummaryListSchema = t.Array(ThemeVersionSummarySchema, { maxItems: 100 })

export const ListThemeVersionsResponseSchema = t.Object({
  ThemeVersionSummaryList: t.Optional(t.Intersect([ThemeVersionSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ThemeSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ThemeNameSchema, t.Unknown()])),
    ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
    LatestVersionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The theme summary.' },
)

export const ThemeSummaryListSchema = t.Array(ThemeSummarySchema, { maxItems: 100 })

export const ListThemesResponseSchema = t.Object({
  ThemeSummaryList: t.Optional(t.Intersect([ThemeSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListUserGroupsResponseSchema = t.Object({
  GroupList: t.Optional(t.Intersect([GroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UserListSchema = t.Array(UserSchema)

export const ListUsersResponseSchema = t.Object({
  UserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const PutDataSetRefreshPropertiesResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RegisterUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
  UserInvitationUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RestoreAnalysisResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SearchAnalysesResponseSchema = t.Object({
  AnalysisSummaryList: t.Optional(t.Intersect([AnalysisSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterOperatorSchema = t.UnionEnum(['StringEquals', 'StringLike'], {
  default: undefined,
})

export const AnalysisFilterAttributeSchema = t.UnionEnum(
  [
    'QUICKSIGHT_USER',
    'QUICKSIGHT_VIEWER_OR_OWNER',
    'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
    'QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_SOLE_OWNER',
    'ANALYSIS_NAME',
  ],
  { default: undefined },
)

export const AnalysisSearchFilterSchema = t.Object(
  {
    Operator: t.Optional(t.Intersect([FilterOperatorSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AnalysisFilterAttributeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A filter that you apply when searching for one or more analyses.' },
)

export const SearchDashboardsResponseSchema = t.Object({
  DashboardSummaryList: t.Optional(t.Intersect([DashboardSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DashboardFilterAttributeSchema = t.UnionEnum(
  [
    'QUICKSIGHT_USER',
    'QUICKSIGHT_VIEWER_OR_OWNER',
    'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
    'QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_SOLE_OWNER',
    'DASHBOARD_NAME',
  ],
  { default: undefined },
)

export const DashboardSearchFilterSchema = t.Object(
  {
    Operator: t.Intersect([FilterOperatorSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([DashboardFilterAttributeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A filter that you apply when searching for dashboards. ' },
)

export const SearchDataSetsResponseSchema = t.Object({
  DataSetSummaries: t.Optional(t.Intersect([DataSetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DataSetFilterAttributeSchema = t.UnionEnum(
  [
    'QUICKSIGHT_VIEWER_OR_OWNER',
    'QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
    'DIRECT_QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_SOLE_OWNER',
    'DATASET_NAME',
  ],
  { default: undefined },
)

export const DataSetSearchFilterSchema = t.Object(
  {
    Operator: t.Intersect([FilterOperatorSchema, t.Unknown()]),
    Name: t.Intersect([DataSetFilterAttributeSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A filter that you apply when searching for datasets.' },
)

export const DataSourceSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description: 'A <code>DataSourceSummary</code> object that returns a summary of a data source.',
  },
)

export const DataSourceSummaryListSchema = t.Array(DataSourceSummarySchema)

export const SearchDataSourcesResponseSchema = t.Object({
  DataSourceSummaries: t.Optional(t.Intersect([DataSourceSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DataSourceFilterAttributeSchema = t.UnionEnum(
  [
    'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
    'DIRECT_QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_SOLE_OWNER',
    'DATASOURCE_NAME',
  ],
  { default: undefined },
)

export const DataSourceSearchFilterSchema = t.Object(
  {
    Operator: t.Intersect([FilterOperatorSchema, t.Unknown()]),
    Name: t.Intersect([DataSourceFilterAttributeSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A filter that you apply when searching for data sources.' },
)

export const SearchFoldersResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  FolderSummaryList: t.Optional(t.Intersect([FolderSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FolderFilterAttributeSchema = t.UnionEnum(
  [
    'PARENT_FOLDER_ARN',
    'DIRECT_QUICKSIGHT_OWNER',
    'DIRECT_QUICKSIGHT_SOLE_OWNER',
    'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
    'QUICKSIGHT_OWNER',
    'QUICKSIGHT_VIEWER_OR_OWNER',
    'FOLDER_NAME',
  ],
  { default: undefined },
)

export const FolderSearchFilterSchema = t.Object(
  {
    Operator: t.Optional(t.Intersect([FilterOperatorSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([FolderFilterAttributeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A filter to use to search an Amazon QuickSight folder.' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const SearchGroupsResponseSchema = t.Object({
  GroupList: t.Optional(t.Intersect([GroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const GroupFilterOperatorSchema = t.Literal('StartsWith')

export const GroupFilterAttributeSchema = t.Literal('GROUP_NAME')

export const GroupSearchFilterSchema = t.Object(
  {
    Operator: t.Intersect([GroupFilterOperatorSchema, t.Unknown()]),
    Name: t.Intersect([GroupFilterAttributeSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A <code>GroupSearchFilter</code> object that you want to apply to your search.' },
)

export const TagResourceResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UntagResourceResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateAccountCustomizationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
  AccountCustomization: t.Optional(t.Intersect([AccountCustomizationSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateAccountSettingsResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateAnalysisResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  UpdateStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateAnalysisPermissionsResponseSchema = t.Object({
  AnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnalysisId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateDashboardResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateDashboardPermissionsResponseSchema = t.Object({
  DashboardArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  LinkSharingConfiguration: t.Optional(t.Intersect([LinkSharingConfigurationSchema, t.Unknown()])),
})

export const UpdateDashboardPublishedVersionResponseSchema = t.Object({
  DashboardId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  DashboardArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  IngestionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  IngestionId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateDataSetPermissionsResponseSchema = t.Object({
  DataSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateDataSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  UpdateStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateDataSourcePermissionsResponseSchema = t.Object({
  DataSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateFolderResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateFolderPermissionsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  FolderId: t.Optional(t.Intersect([RestrictiveResourceIdSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateIAMPolicyAssignmentResponseSchema = t.Object({
  AssignmentName: t.Optional(t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()])),
  AssignmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Identities: t.Optional(t.Intersect([IdentityMapSchema, t.Unknown()])),
  AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateIpRestrictionResponseSchema = t.Object({
  AwsAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdatePublicSharingSettingsResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateRefreshScheduleResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateTemplateResponseSchema = t.Object({
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateTemplateAliasResponseSchema = t.Object({
  TemplateAlias: t.Optional(t.Intersect([TemplateAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateTemplatePermissionsResponseSchema = t.Object({
  TemplateId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  TemplateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateThemeResponseSchema = t.Object({
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  VersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateThemeAliasResponseSchema = t.Object({
  ThemeAlias: t.Optional(t.Intersect([ThemeAliasSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateThemePermissionsResponseSchema = t.Object({
  ThemeId: t.Optional(t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()])),
  ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const UpdateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
  RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const AdditionalDashboardIdListSchema = t.Array(ShortRestrictiveResourceIdSchema, {
  minItems: 1,
  maxItems: 20,
})

export const AnalysisSearchFilterListSchema = t.Array(AnalysisSearchFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const AnalysisSourceEntitySchema = t.Object(
  { SourceTemplate: t.Optional(t.Intersect([AnalysisSourceTemplateSchema, t.Unknown()])) },
  { description: 'The source entity of an analysis.' },
)

export const AnonymousUserEmbeddingExperienceConfigurationSchema = t.Object(
  {
    Dashboard: t.Optional(
      t.Intersect([AnonymousUserDashboardEmbeddingConfigurationSchema, t.Unknown()]),
    ),
    DashboardVisual: t.Optional(
      t.Intersect([AnonymousUserDashboardVisualEmbeddingConfigurationSchema, t.Unknown()]),
    ),
    QSearchBar: t.Optional(
      t.Intersect([AnonymousUserQSearchBarEmbeddingConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
  },
)

export const ArnListSchema = t.Array(ArnSchema)

export const AuthenticationMethodOptionSchema = t.UnionEnum(
  ['IAM_AND_QUICKSIGHT', 'IAM_ONLY', 'ACTIVE_DIRECTORY'],
  { default: undefined },
)

export const AwsAndAccountIdSchema = t.String({ pattern: '^(aws|[0-9]{12})$' })

export const CIDRSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[1-9]))$',
})

export const CancelIngestionRequestSchema = t.Object({}, { title: 'CancelIngestionRequest' })

export const CreateAccountCustomizationRequestSchema = t.Object(
  {
    AccountCustomization: t.Intersect([AccountCustomizationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAccountCustomizationRequest' },
)

export const GroupsListSchema = t.Array(StringSchema)

export const CreateAccountSubscriptionRequestSchema = t.Object(
  {
    Edition: t.Intersect([EditionSchema, t.Unknown()]),
    AuthenticationMethod: t.Intersect([AuthenticationMethodOptionSchema, t.Unknown()]),
    AccountName: t.Intersect([StringSchema, t.Unknown()]),
    NotificationEmail: t.Intersect([StringSchema, t.Unknown()]),
    ActiveDirectoryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Realm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdminGroup: t.Optional(t.Intersect([GroupsListSchema, t.Unknown()])),
    AuthorGroup: t.Optional(t.Intersect([GroupsListSchema, t.Unknown()])),
    ReaderGroup: t.Optional(t.Intersect([GroupsListSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ContactNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateAccountSubscriptionRequest' },
)

export const ParametersSchema = t.Object(
  {
    StringParameters: t.Optional(t.Intersect([StringParameterListSchema, t.Unknown()])),
    IntegerParameters: t.Optional(t.Intersect([IntegerParameterListSchema, t.Unknown()])),
    DecimalParameters: t.Optional(t.Intersect([DecimalParameterListSchema, t.Unknown()])),
    DateTimeParameters: t.Optional(t.Intersect([DateTimeParameterListSchema, t.Unknown()])),
  },
  { description: "A list of Amazon QuickSight parameters and the list's override values." },
)

export const CreateAnalysisRequestSchema = t.Object(
  {
    Name: t.Intersect([AnalysisNameSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    SourceEntity: t.Optional(t.Intersect([AnalysisSourceEntitySchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([AnalysisDefinitionSchema, t.Unknown()])),
  },
  { title: 'CreateAnalysisRequest' },
)

export const DashboardSourceEntitySchema = t.Object(
  { SourceTemplate: t.Optional(t.Intersect([DashboardSourceTemplateSchema, t.Unknown()])) },
  { description: 'Dashboard source entity.' },
)

export const CreateDashboardRequestSchema = t.Object(
  {
    Name: t.Intersect([DashboardNameSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    SourceEntity: t.Optional(t.Intersect([DashboardSourceEntitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    DashboardPublishOptions: t.Optional(t.Intersect([DashboardPublishOptionsSchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([DashboardVersionDefinitionSchema, t.Unknown()])),
  },
  { title: 'CreateDashboardRequest' },
)

export const CreateDataSetRequestSchema = t.Object(
  {
    DataSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PhysicalTableMap: t.Intersect([PhysicalTableMapSchema, t.Unknown()]),
    LogicalTableMap: t.Optional(t.Intersect([LogicalTableMapSchema, t.Unknown()])),
    ImportMode: t.Intersect([DataSetImportModeSchema, t.Unknown()]),
    ColumnGroups: t.Optional(t.Intersect([ColumnGroupListSchema, t.Unknown()])),
    FieldFolders: t.Optional(t.Intersect([FieldFolderMapSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    RowLevelPermissionDataSet: t.Optional(
      t.Intersect([RowLevelPermissionDataSetSchema, t.Unknown()]),
    ),
    RowLevelPermissionTagConfiguration: t.Optional(
      t.Intersect([RowLevelPermissionTagConfigurationSchema, t.Unknown()]),
    ),
    ColumnLevelPermissionRules: t.Optional(
      t.Intersect([ColumnLevelPermissionRuleListSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DataSetUsageConfiguration: t.Optional(DataSetUsageConfigurationSchema),
  },
  { title: 'CreateDataSetRequest' },
)

export const DataSourceCredentialsSchema = t.Object(
  {
    CredentialPair: t.Optional(t.Intersect([CredentialPairSchema, t.Unknown()])),
    CopySourceArn: t.Optional(t.Intersect([CopySourceArnSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  },
  {
    description:
      'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export const CreateDataSourceRequestSchema = t.Object(
  {
    DataSourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Type: t.Intersect([DataSourceTypeSchema, t.Unknown()]),
    DataSourceParameters: t.Optional(t.Intersect([DataSourceParametersSchema, t.Unknown()])),
    Credentials: t.Optional(t.Intersect([DataSourceCredentialsSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    VpcConnectionProperties: t.Optional(t.Intersect([VpcConnectionPropertiesSchema, t.Unknown()])),
    SslProperties: t.Optional(t.Intersect([SslPropertiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDataSourceRequest' },
)

export const CreateFolderMembershipRequestSchema = t.Object(
  {},
  { title: 'CreateFolderMembershipRequest' },
)

export const CreateFolderRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FolderNameSchema, t.Unknown()])),
    FolderType: t.Optional(t.Intersect([FolderTypeSchema, t.Unknown()])),
    ParentFolderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFolderRequest' },
)

export const CreateGroupMembershipRequestSchema = t.Object(
  {},
  { title: 'CreateGroupMembershipRequest' },
)

export const CreateGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([GroupDescriptionSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest', description: 'The request object for this operation. ' },
)

export const CreateIAMPolicyAssignmentRequestSchema = t.Object(
  {
    AssignmentName: t.Intersect([IAMPolicyAssignmentNameSchema, t.Unknown()]),
    AssignmentStatus: t.Intersect([AssignmentStatusSchema, t.Unknown()]),
    PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Identities: t.Optional(t.Intersect([IdentityMapSchema, t.Unknown()])),
  },
  { title: 'CreateIAMPolicyAssignmentRequest' },
)

export const CreateIngestionRequestSchema = t.Object(
  { IngestionType: t.Optional(t.Intersect([IngestionTypeSchema, t.Unknown()])) },
  { title: 'CreateIngestionRequest' },
)

export const CreateNamespaceRequestSchema = t.Object(
  {
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    IdentityStore: t.Intersect([IdentityStoreSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateNamespaceRequest' },
)

export const CreateRefreshScheduleRequestSchema = t.Object(
  { Schedule: t.Intersect([RefreshScheduleSchema, t.Unknown()]) },
  { title: 'CreateRefreshScheduleRequest' },
)

export const CreateTemplateAliasRequestSchema = t.Object(
  { TemplateVersionNumber: t.Intersect([VersionNumberSchema, t.Unknown()]) },
  { title: 'CreateTemplateAliasRequest' },
)

export const TemplateSourceEntitySchema = t.Object(
  {
    SourceAnalysis: t.Optional(t.Intersect([TemplateSourceAnalysisSchema, t.Unknown()])),
    SourceTemplate: t.Optional(t.Intersect([TemplateSourceTemplateSchema, t.Unknown()])),
  },
  { description: 'The source entity of the template.' },
)

export const CreateTemplateRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    SourceEntity: t.Optional(t.Intersect([TemplateSourceEntitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([TemplateVersionDefinitionSchema, t.Unknown()])),
  },
  { title: 'CreateTemplateRequest' },
)

export const CreateThemeAliasRequestSchema = t.Object(
  { ThemeVersionNumber: t.Intersect([VersionNumberSchema, t.Unknown()]) },
  { title: 'CreateThemeAliasRequest' },
)

export const CreateThemeRequestSchema = t.Object(
  {
    Name: t.Intersect([ThemeNameSchema, t.Unknown()]),
    BaseThemeId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    Configuration: t.Intersect([ThemeConfigurationSchema, t.Unknown()]),
    Permissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateThemeRequest' },
)

export const DashboardSearchFilterListSchema = t.Array(DashboardSearchFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const DataSetSearchFilterListSchema = t.Array(DataSetSearchFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const DataSourceSearchFilterListSchema = t.Array(DataSourceSearchFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const DeleteAccountCustomizationRequestSchema = t.Object(
  {},
  { title: 'DeleteAccountCustomizationRequest' },
)

export const DeleteAccountSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DeleteAccountSubscriptionRequest' },
)

export const RecoveryWindowInDaysSchema = t.Integer({ minimum: 7, maximum: 30 })

export const DeleteAnalysisRequestSchema = t.Object({}, { title: 'DeleteAnalysisRequest' })

export const DeleteDashboardRequestSchema = t.Object({}, { title: 'DeleteDashboardRequest' })

export const DeleteDataSetRefreshPropertiesRequestSchema = t.Object(
  {},
  { title: 'DeleteDataSetRefreshPropertiesRequest' },
)

export const DeleteDataSetRequestSchema = t.Object({}, { title: 'DeleteDataSetRequest' })

export const DeleteDataSourceRequestSchema = t.Object({}, { title: 'DeleteDataSourceRequest' })

export const DeleteFolderMembershipRequestSchema = t.Object(
  {},
  { title: 'DeleteFolderMembershipRequest' },
)

export const DeleteFolderRequestSchema = t.Object({}, { title: 'DeleteFolderRequest' })

export const DeleteGroupMembershipRequestSchema = t.Object(
  {},
  { title: 'DeleteGroupMembershipRequest' },
)

export const DeleteGroupRequestSchema = t.Object({}, { title: 'DeleteGroupRequest' })

export const DeleteIAMPolicyAssignmentRequestSchema = t.Object(
  {},
  { title: 'DeleteIAMPolicyAssignmentRequest' },
)

export const DeleteNamespaceRequestSchema = t.Object({}, { title: 'DeleteNamespaceRequest' })

export const DeleteRefreshScheduleRequestSchema = t.Object(
  {},
  { title: 'DeleteRefreshScheduleRequest' },
)

export const DeleteTemplateAliasRequestSchema = t.Object(
  {},
  { title: 'DeleteTemplateAliasRequest' },
)

export const DeleteTemplateRequestSchema = t.Object({}, { title: 'DeleteTemplateRequest' })

export const DeleteThemeAliasRequestSchema = t.Object({}, { title: 'DeleteThemeAliasRequest' })

export const DeleteThemeRequestSchema = t.Object({}, { title: 'DeleteThemeRequest' })

export const DeleteUserByPrincipalIdRequestSchema = t.Object(
  {},
  { title: 'DeleteUserByPrincipalIdRequest', description: '<p/>' },
)

export const DeleteUserRequestSchema = t.Object({}, { title: 'DeleteUserRequest' })

export const Boolean2Schema = t.Boolean()

export const DescribeAccountCustomizationRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountCustomizationRequest' },
)

export const DescribeAccountSettingsRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountSettingsRequest' },
)

export const DescribeAccountSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountSubscriptionRequest' },
)

export const DescribeAnalysisDefinitionRequestSchema = t.Object(
  {},
  { title: 'DescribeAnalysisDefinitionRequest' },
)

export const DescribeAnalysisPermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeAnalysisPermissionsRequest' },
)

export const DescribeAnalysisRequestSchema = t.Object({}, { title: 'DescribeAnalysisRequest' })

export const DescribeDashboardDefinitionRequestSchema = t.Object(
  {},
  { title: 'DescribeDashboardDefinitionRequest' },
)

export const DescribeDashboardPermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeDashboardPermissionsRequest' },
)

export const DescribeDashboardRequestSchema = t.Object({}, { title: 'DescribeDashboardRequest' })

export const DescribeDataSetPermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeDataSetPermissionsRequest' },
)

export const DescribeDataSetRefreshPropertiesRequestSchema = t.Object(
  {},
  { title: 'DescribeDataSetRefreshPropertiesRequest' },
)

export const DescribeDataSetRequestSchema = t.Object({}, { title: 'DescribeDataSetRequest' })

export const DescribeDataSourcePermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeDataSourcePermissionsRequest' },
)

export const DescribeDataSourceRequestSchema = t.Object({}, { title: 'DescribeDataSourceRequest' })

export const DescribeFolderPermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeFolderPermissionsRequest' },
)

export const DescribeFolderRequestSchema = t.Object({}, { title: 'DescribeFolderRequest' })

export const DescribeFolderResolvedPermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeFolderResolvedPermissionsRequest' },
)

export const DescribeGroupMembershipRequestSchema = t.Object(
  {},
  { title: 'DescribeGroupMembershipRequest' },
)

export const DescribeGroupRequestSchema = t.Object({}, { title: 'DescribeGroupRequest' })

export const DescribeIAMPolicyAssignmentRequestSchema = t.Object(
  {},
  { title: 'DescribeIAMPolicyAssignmentRequest' },
)

export const DescribeIngestionRequestSchema = t.Object({}, { title: 'DescribeIngestionRequest' })

export const DescribeIpRestrictionRequestSchema = t.Object(
  {},
  { title: 'DescribeIpRestrictionRequest' },
)

export const DescribeNamespaceRequestSchema = t.Object({}, { title: 'DescribeNamespaceRequest' })

export const DescribeRefreshScheduleRequestSchema = t.Object(
  {},
  { title: 'DescribeRefreshScheduleRequest' },
)

export const DescribeTemplateAliasRequestSchema = t.Object(
  {},
  { title: 'DescribeTemplateAliasRequest' },
)

export const DescribeTemplateDefinitionRequestSchema = t.Object(
  {},
  { title: 'DescribeTemplateDefinitionRequest' },
)

export const DescribeTemplatePermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeTemplatePermissionsRequest' },
)

export const DescribeTemplateRequestSchema = t.Object({}, { title: 'DescribeTemplateRequest' })

export const DescribeThemeAliasRequestSchema = t.Object({}, { title: 'DescribeThemeAliasRequest' })

export const DescribeThemePermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeThemePermissionsRequest' },
)

export const DescribeThemeRequestSchema = t.Object({}, { title: 'DescribeThemeRequest' })

export const DescribeUserRequestSchema = t.Object({}, { title: 'DescribeUserRequest' })

export const EmbeddingIdentityTypeSchema = t.UnionEnum(['IAM', 'QUICKSIGHT', 'ANONYMOUS'], {
  default: undefined,
})

export const EntryPointSchema = t.String({ minLength: 1, maxLength: 1000 })

export const FieldFolderPathSchema = t.String({ minLength: 1, maxLength: 1000 })

export const FolderSearchFilterListSchema = t.Array(FolderSearchFilterSchema, { maxItems: 100 })

export const SessionLifetimeInMinutesSchema = t.Integer({ minimum: 15, maximum: 600 })

export const SessionTagListSchema = t.Array(SessionTagSchema, { minItems: 1, maxItems: 50 })

export const StringListSchema = t.Array(StringSchema)

export const GenerateEmbedUrlForAnonymousUserRequestSchema = t.Object(
  {
    SessionLifetimeInMinutes: t.Optional(
      t.Intersect([SessionLifetimeInMinutesSchema, t.Unknown()]),
    ),
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    SessionTags: t.Optional(t.Intersect([SessionTagListSchema, t.Unknown()])),
    AuthorizedResourceArns: t.Intersect([ArnListSchema, t.Unknown()]),
    ExperienceConfiguration: t.Intersect([
      AnonymousUserEmbeddingExperienceConfigurationSchema,
      t.Unknown(),
    ]),
    AllowedDomains: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'GenerateEmbedUrlForAnonymousUserRequest' },
)

export const RegisteredUserEmbeddingExperienceConfigurationSchema = t.Object(
  {
    Dashboard: t.Optional(
      t.Intersect([RegisteredUserDashboardEmbeddingConfigurationSchema, t.Unknown()]),
    ),
    QuickSightConsole: t.Optional(
      t.Intersect([RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema, t.Unknown()]),
    ),
    QSearchBar: t.Optional(
      t.Intersect([RegisteredUserQSearchBarEmbeddingConfigurationSchema, t.Unknown()]),
    ),
    DashboardVisual: t.Optional(
      t.Intersect([RegisteredUserDashboardVisualEmbeddingConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
  },
)

export const GenerateEmbedUrlForRegisteredUserRequestSchema = t.Object(
  {
    SessionLifetimeInMinutes: t.Optional(
      t.Intersect([SessionLifetimeInMinutesSchema, t.Unknown()]),
    ),
    UserArn: t.Intersect([ArnSchema, t.Unknown()]),
    ExperienceConfiguration: t.Intersect([
      RegisteredUserEmbeddingExperienceConfigurationSchema,
      t.Unknown(),
    ]),
    AllowedDomains: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'GenerateEmbedUrlForRegisteredUserRequest' },
)

export const GetDashboardEmbedUrlRequestSchema = t.Object(
  {},
  { title: 'GetDashboardEmbedUrlRequest' },
)

export const GetSessionEmbedUrlRequestSchema = t.Object({}, { title: 'GetSessionEmbedUrlRequest' })

export const GroupSearchFilterListSchema = t.Array(GroupSearchFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const IngestionMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAnalysesRequestSchema = t.Object({}, { title: 'ListAnalysesRequest' })

export const ListDashboardVersionsRequestSchema = t.Object(
  {},
  { title: 'ListDashboardVersionsRequest' },
)

export const ListDashboardsRequestSchema = t.Object({}, { title: 'ListDashboardsRequest' })

export const ListDataSetsRequestSchema = t.Object({}, { title: 'ListDataSetsRequest' })

export const ListDataSourcesRequestSchema = t.Object({}, { title: 'ListDataSourcesRequest' })

export const ListFolderMembersRequestSchema = t.Object({}, { title: 'ListFolderMembersRequest' })

export const ListFoldersRequestSchema = t.Object({}, { title: 'ListFoldersRequest' })

export const ListGroupMembershipsRequestSchema = t.Object(
  {},
  { title: 'ListGroupMembershipsRequest' },
)

export const ListGroupsRequestSchema = t.Object({}, { title: 'ListGroupsRequest' })

export const ListIAMPolicyAssignmentsForUserRequestSchema = t.Object(
  {},
  { title: 'ListIAMPolicyAssignmentsForUserRequest' },
)

export const ListIAMPolicyAssignmentsRequestSchema = t.Object(
  { AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])) },
  { title: 'ListIAMPolicyAssignmentsRequest' },
)

export const ListIngestionsRequestSchema = t.Object({}, { title: 'ListIngestionsRequest' })

export const ListNamespacesRequestSchema = t.Object({}, { title: 'ListNamespacesRequest' })

export const ListRefreshSchedulesRequestSchema = t.Object(
  {},
  { title: 'ListRefreshSchedulesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTemplateAliasesRequestSchema = t.Object(
  {},
  { title: 'ListTemplateAliasesRequest' },
)

export const ListTemplateVersionsRequestSchema = t.Object(
  {},
  { title: 'ListTemplateVersionsRequest' },
)

export const ListTemplatesRequestSchema = t.Object({}, { title: 'ListTemplatesRequest' })

export const ListThemeAliasesRequestSchema = t.Object({}, { title: 'ListThemeAliasesRequest' })

export const ListThemeVersionsRequestSchema = t.Object({}, { title: 'ListThemeVersionsRequest' })

export const ListThemesRequestSchema = t.Object({}, { title: 'ListThemesRequest' })

export const ListUserGroupsRequestSchema = t.Object({}, { title: 'ListUserGroupsRequest' })

export const ListUsersRequestSchema = t.Object({}, { title: 'ListUsersRequest' })

export const PutDataSetRefreshPropertiesRequestSchema = t.Object(
  { DataSetRefreshProperties: t.Intersect([DataSetRefreshPropertiesSchema, t.Unknown()]) },
  { title: 'PutDataSetRefreshPropertiesRequest' },
)

export const RoleSessionNameSchema = t.String({
  pattern: '[\\w+=.@-]*',
  minLength: 2,
  maxLength: 64,
})

export const RegisterUserRequestSchema = t.Object(
  {
    IdentityType: t.Intersect([IdentityTypeSchema, t.Unknown()]),
    Email: t.Intersect([StringSchema, t.Unknown()]),
    UserRole: t.Intersect([UserRoleSchema, t.Unknown()]),
    IamArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SessionName: t.Optional(t.Intersect([RoleSessionNameSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    CustomPermissionsName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    ExternalLoginFederationProviderType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomFederationProviderUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalLoginId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RegisterUserRequest' },
)

export const RestoreAnalysisRequestSchema = t.Object({}, { title: 'RestoreAnalysisRequest' })

export const SearchAnalysesRequestSchema = t.Object(
  {
    Filters: t.Intersect([AnalysisSearchFilterListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchAnalysesRequest' },
)

export const SearchDashboardsRequestSchema = t.Object(
  {
    Filters: t.Intersect([DashboardSearchFilterListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchDashboardsRequest' },
)

export const SearchDataSetsRequestSchema = t.Object(
  {
    Filters: t.Intersect([DataSetSearchFilterListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchDataSetsRequest' },
)

export const SearchDataSourcesRequestSchema = t.Object(
  {
    Filters: t.Intersect([DataSourceSearchFilterListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchDataSourcesRequest' },
)

export const SearchFoldersRequestSchema = t.Object(
  {
    Filters: t.Intersect([FolderSearchFilterListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchFoldersRequest' },
)

export const SearchGroupsRequestSchema = t.Object(
  { Filters: t.Intersect([GroupSearchFilterListSchema, t.Unknown()]) },
  { title: 'SearchGroupsRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAccountCustomizationRequestSchema = t.Object(
  { AccountCustomization: t.Intersect([AccountCustomizationSchema, t.Unknown()]) },
  { title: 'UpdateAccountCustomizationRequest' },
)

export const UpdateAccountSettingsRequestSchema = t.Object(
  {
    DefaultNamespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    NotificationEmail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TerminationProtectionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateAccountSettingsRequest' },
)

export const UpdateResourcePermissionListSchema = t.Array(ResourcePermissionSchema, {
  maxItems: 100,
})

export const UpdateAnalysisPermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateAnalysisPermissionsRequest' },
)

export const UpdateAnalysisRequestSchema = t.Object(
  {
    Name: t.Intersect([AnalysisNameSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    SourceEntity: t.Optional(t.Intersect([AnalysisSourceEntitySchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([AnalysisDefinitionSchema, t.Unknown()])),
  },
  { title: 'UpdateAnalysisRequest' },
)

export const UpdateLinkPermissionListSchema = t.Array(ResourcePermissionSchema, { maxItems: 2 })

export const UpdateDashboardPermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
    GrantLinkPermissions: t.Optional(t.Intersect([UpdateLinkPermissionListSchema, t.Unknown()])),
    RevokeLinkPermissions: t.Optional(t.Intersect([UpdateLinkPermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateDashboardPermissionsRequest' },
)

export const UpdateDashboardPublishedVersionRequestSchema = t.Object(
  {},
  { title: 'UpdateDashboardPublishedVersionRequest' },
)

export const UpdateDashboardRequestSchema = t.Object(
  {
    Name: t.Intersect([DashboardNameSchema, t.Unknown()]),
    SourceEntity: t.Optional(t.Intersect([DashboardSourceEntitySchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    DashboardPublishOptions: t.Optional(t.Intersect([DashboardPublishOptionsSchema, t.Unknown()])),
    ThemeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([DashboardVersionDefinitionSchema, t.Unknown()])),
  },
  { title: 'UpdateDashboardRequest' },
)

export const UpdateDataSetPermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateDataSetPermissionsRequest' },
)

export const UpdateDataSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PhysicalTableMap: t.Intersect([PhysicalTableMapSchema, t.Unknown()]),
    LogicalTableMap: t.Optional(t.Intersect([LogicalTableMapSchema, t.Unknown()])),
    ImportMode: t.Intersect([DataSetImportModeSchema, t.Unknown()]),
    ColumnGroups: t.Optional(t.Intersect([ColumnGroupListSchema, t.Unknown()])),
    FieldFolders: t.Optional(t.Intersect([FieldFolderMapSchema, t.Unknown()])),
    RowLevelPermissionDataSet: t.Optional(
      t.Intersect([RowLevelPermissionDataSetSchema, t.Unknown()]),
    ),
    RowLevelPermissionTagConfiguration: t.Optional(
      t.Intersect([RowLevelPermissionTagConfigurationSchema, t.Unknown()]),
    ),
    ColumnLevelPermissionRules: t.Optional(
      t.Intersect([ColumnLevelPermissionRuleListSchema, t.Unknown()]),
    ),
    DataSetUsageConfiguration: t.Optional(DataSetUsageConfigurationSchema),
  },
  { title: 'UpdateDataSetRequest' },
)

export const UpdateDataSourcePermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateDataSourcePermissionsRequest' },
)

export const UpdateDataSourceRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    DataSourceParameters: t.Optional(t.Intersect([DataSourceParametersSchema, t.Unknown()])),
    Credentials: t.Optional(t.Intersect([DataSourceCredentialsSchema, t.Unknown()])),
    VpcConnectionProperties: t.Optional(t.Intersect([VpcConnectionPropertiesSchema, t.Unknown()])),
    SslProperties: t.Optional(t.Intersect([SslPropertiesSchema, t.Unknown()])),
  },
  { title: 'UpdateDataSourceRequest' },
)

export const UpdateFolderPermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([ResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateFolderPermissionsRequest' },
)

export const UpdateFolderRequestSchema = t.Object(
  { Name: t.Intersect([FolderNameSchema, t.Unknown()]) },
  { title: 'UpdateFolderRequest' },
)

export const UpdateGroupRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([GroupDescriptionSchema, t.Unknown()])) },
  { title: 'UpdateGroupRequest' },
)

export const UpdateIAMPolicyAssignmentRequestSchema = t.Object(
  {
    AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
    PolicyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Identities: t.Optional(t.Intersect([IdentityMapSchema, t.Unknown()])),
  },
  { title: 'UpdateIAMPolicyAssignmentRequest' },
)

export const UpdateIpRestrictionRequestSchema = t.Object(
  {
    IpRestrictionRuleMap: t.Optional(t.Intersect([IpRestrictionRuleMapSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateIpRestrictionRequest' },
)

export const UpdatePublicSharingSettingsRequestSchema = t.Object(
  { PublicSharingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'UpdatePublicSharingSettingsRequest' },
)

export const UpdateRefreshScheduleRequestSchema = t.Object(
  { Schedule: t.Intersect([RefreshScheduleSchema, t.Unknown()]) },
  { title: 'UpdateRefreshScheduleRequest' },
)

export const UpdateTemplateAliasRequestSchema = t.Object(
  { TemplateVersionNumber: t.Intersect([VersionNumberSchema, t.Unknown()]) },
  { title: 'UpdateTemplateAliasRequest' },
)

export const UpdateTemplatePermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateTemplatePermissionsRequest' },
)

export const UpdateTemplateRequestSchema = t.Object(
  {
    SourceEntity: t.Optional(t.Intersect([TemplateSourceEntitySchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([TemplateVersionDefinitionSchema, t.Unknown()])),
  },
  { title: 'UpdateTemplateRequest' },
)

export const UpdateThemeAliasRequestSchema = t.Object(
  { ThemeVersionNumber: t.Intersect([VersionNumberSchema, t.Unknown()]) },
  { title: 'UpdateThemeAliasRequest' },
)

export const UpdateThemePermissionsRequestSchema = t.Object(
  {
    GrantPermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
    RevokePermissions: t.Optional(t.Intersect([UpdateResourcePermissionListSchema, t.Unknown()])),
  },
  { title: 'UpdateThemePermissionsRequest' },
)

export const UpdateThemeRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ThemeNameSchema, t.Unknown()])),
    BaseThemeId: t.Intersect([ShortRestrictiveResourceIdSchema, t.Unknown()]),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ThemeConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateThemeRequest' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    Email: t.Intersect([StringSchema, t.Unknown()]),
    Role: t.Intersect([UserRoleSchema, t.Unknown()]),
    CustomPermissionsName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    UnapplyCustomPermissions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExternalLoginFederationProviderType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomFederationProviderUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalLoginId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateUserRequest' },
)
