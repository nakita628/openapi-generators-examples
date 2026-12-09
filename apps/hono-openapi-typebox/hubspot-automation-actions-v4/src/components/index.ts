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

export const IntegerFieldSchemaSchema = Type.Object(
  {
    maximum: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum value allowed for the integer field.',
        examples: [null],
      }),
    ),
    minimum: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum value allowed for the integer field.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('INTEGER', {
        description: 'The type of the field, which is set to INTEGER.',
        examples: [null],
        default: 'INTEGER',
      }),
    ),
  },
  { ref: 'IntegerFieldSchema', examples: [null] },
)

export type IntegerFieldSchema = Static<typeof IntegerFieldSchemaSchema>

export const LongFieldSchemaSchema = Type.Object(
  {
    maximum: Type.Optional(
      Type.Integer({
        description: 'The maximum value allowed for the long field.',
        examples: [null],
      }),
    ),
    minimum: Type.Optional(
      Type.Integer({
        description: 'The minimum value allowed for the long field.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('LONG', {
        description: 'The type of the field, which is LONG by default.',
        examples: [null],
        default: 'LONG',
      }),
    ),
  },
  { ref: 'LongFieldSchema', examples: [null] },
)

export type LongFieldSchema = Static<typeof LongFieldSchemaSchema>

export const DoubleFieldSchemaSchema = Type.Object(
  {
    maximum: Type.Optional(
      Type.Number({
        description: 'The maximum allowable value for the double field.',
        examples: [null],
      }),
    ),
    minimum: Type.Optional(
      Type.Number({
        description: 'The minimum allowable value for the double field.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('DOUBLE', {
        description: 'Indicates the field type as DOUBLE.',
        examples: [null],
        default: 'DOUBLE',
      }),
    ),
  },
  { ref: 'DoubleFieldSchema', examples: [null] },
)

export type DoubleFieldSchema = Static<typeof DoubleFieldSchemaSchema>

export const StringFieldSchemaSchema = Type.Object(
  {
    allowedObjectTypeIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATE'),
          Type.Literal('DATE_TIME'),
          Type.Literal('MONTH_AND_DAY'),
          Type.Literal('OBJECT_COORDINATE'),
          Type.Literal('OBJECT_PROPERTY'),
          Type.Literal('OBJECT_TYPE'),
          Type.Literal('TIME'),
          Type.Literal('URI'),
        ],
        {
          description:
            'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
          examples: [null],
        },
      ),
    ),
    type: Type.Optional(
      Type.Literal('STRING', {
        description: 'Indicates that the type is a string, with the default value being STRING.',
        examples: [null],
        default: 'STRING',
      }),
    ),
  },
  { ref: 'StringFieldSchema', examples: [null] },
)

export type StringFieldSchema = Static<typeof StringFieldSchemaSchema>

export const BooleanFieldSchemaSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('BOOLEAN', {
        description:
          'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
        examples: [null],
        default: 'BOOLEAN',
      }),
    ),
  },
  { ref: 'BooleanFieldSchema', examples: [null] },
)

export type BooleanFieldSchema = Static<typeof BooleanFieldSchemaSchema>

export const ObjectFieldSchemaSchema = Type.Object(
  {
    properties: Type.Object(
      {},
      { description: 'Contains the properties of the object.', examples: [null] },
    ),
    type: Type.Optional(
      Type.Literal('OBJECT', {
        description: "Specifies the type of the field, which is 'OBJECT' by default.",
        examples: [null],
        default: 'OBJECT',
      }),
    ),
  },
  { ref: 'ObjectFieldSchema', examples: [null] },
)

export type ObjectFieldSchema = Static<typeof ObjectFieldSchemaSchema>

export const UnknownFieldSchemaSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('UNKNOWN', {
        description:
          "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
        examples: [null],
        default: 'UNKNOWN',
      }),
    ),
  },
  { ref: 'UnknownFieldSchema', examples: [null] },
)

export type UnknownFieldSchema = Static<typeof UnknownFieldSchemaSchema>

export const ArrayFieldSchemaSchema = Type.Cyclic(
  {
    ArrayFieldSchemaSchema: Type.Object(
      {
        items: Type.Union(
          [
            IntegerFieldSchemaSchema,
            LongFieldSchemaSchema,
            DoubleFieldSchemaSchema,
            StringFieldSchemaSchema,
            BooleanFieldSchemaSchema,
            Type.Ref('ArrayFieldSchemaSchema'),
            ObjectFieldSchemaSchema,
            UnknownFieldSchemaSchema,
          ],
          {
            description:
              'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
            examples: [null],
          },
        ),
        type: Type.Optional(
          Type.Literal('ARRAY', {
            description: "Specifies that the field is of type 'ARRAY'.",
            examples: [null],
            default: 'ARRAY',
          }),
        ),
      },
      { examples: [null] },
    ),
  },
  'ArrayFieldSchemaSchema',
  { ref: 'ArrayFieldSchema' },
)

export type ArrayFieldSchema = Static<typeof ArrayFieldSchemaSchema>

export const CallbackCompletionBatchRequestSchema = Type.Object(
  {
    callbackId: Type.String({
      description: 'The unique identifier for the callback.',
      examples: [null],
    }),
    failureReasonType: Type.Optional(
      Type.String({
        description: 'Specifies the type of failure reason for the callback completion.',
        examples: [null],
      }),
    ),
    outputFields: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Holds the output fields for the callback completion.',
      examples: [null],
    }),
    typedOutputs: Type.Object(
      {},
      { description: 'Contains the typed outputs for the callback completion.', examples: [null] },
    ),
  },
  { ref: 'CallbackCompletionBatchRequest', examples: [null] },
)

export type CallbackCompletionBatchRequest = Static<typeof CallbackCompletionBatchRequestSchema>

export const BatchInputCallbackCompletionBatchRequestSchema = Type.Object(
  {
    inputs: Type.Array(CallbackCompletionBatchRequestSchema, {
      description:
        'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputCallbackCompletionBatchRequest', examples: [null] },
)

export type BatchInputCallbackCompletionBatchRequest = Static<
  typeof BatchInputCallbackCompletionBatchRequestSchema
>

export const CallbackCompletionRequestSchema = Type.Object(
  {
    failureReasonType: Type.Optional(
      Type.String({
        description: 'Indicates the reason for the failure of a callback completion.',
        examples: [null],
      }),
    ),
    outputFields: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
      examples: [null],
    }),
    typedOutputs: Type.Object(
      {},
      {
        description: 'Holds the typed outputs related to the callback, structured as an object.',
        examples: [null],
      },
    ),
  },
  { ref: 'CallbackCompletionRequest', examples: [null] },
)

export type CallbackCompletionRequest = Static<typeof CallbackCompletionRequestSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const PublicExecutionTranslationRuleSchema = Type.Object(
  {
    conditions: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description: 'Defines the conditions that must be met for the execution rule to apply.',
      examples: [null],
    }),
    labelName: Type.String({
      description: 'Specifies the name of the label associated with the execution rule.',
      examples: [null],
    }),
  },
  { ref: 'PublicExecutionTranslationRule', examples: [null] },
)

export type PublicExecutionTranslationRule = Static<typeof PublicExecutionTranslationRuleSchema>

export const PublicActionFunctionIdentifierSchema = Type.Object(
  {
    functionType: Type.Union(
      [
        Type.Literal('POST_ACTION_EXECUTION'),
        Type.Literal('POST_FETCH_OPTIONS'),
        Type.Literal('PRE_ACTION_EXECUTION'),
        Type.Literal('PRE_FETCH_OPTIONS'),
      ],
      {
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        examples: [null],
      },
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the function.', examples: [null] }),
    ),
  },
  { ref: 'PublicActionFunctionIdentifier', examples: [null] },
)

export type PublicActionFunctionIdentifier = Static<typeof PublicActionFunctionIdentifierSchema>

export const PublicSingleFieldDependencySchema = Type.Object(
  {
    controllingFieldName: Type.String({
      description: 'The name of the field that controls the dependency.',
      examples: [null],
    }),
    dependencyType: Type.Optional(
      Type.Literal('SINGLE_FIELD', {
        description: "The type of dependency, with the default value being 'SINGLE_FIELD'.",
        examples: [null],
        default: 'SINGLE_FIELD',
      }),
    ),
    dependentFieldNames: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the names of fields that are dependent on the controlling field.',
      examples: [null],
    }),
  },
  { ref: 'PublicSingleFieldDependency', examples: [null] },
)

export type PublicSingleFieldDependency = Static<typeof PublicSingleFieldDependencySchema>

export const PublicConditionalSingleFieldDependencySchema = Type.Object(
  {
    controllingFieldName: Type.String({
      description: 'The name of the field that determines the dependency.',
      examples: [null],
    }),
    controllingFieldValue: Type.String({
      description: 'The value of the controlling field that triggers the dependency.',
      examples: [null],
    }),
    dependencyType: Type.Optional(
      Type.Literal('CONDITIONAL_SINGLE_FIELD', {
        description:
          'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
        examples: [null],
        default: 'CONDITIONAL_SINGLE_FIELD',
      }),
    ),
    dependentFieldNames: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the names of fields that are dependent on the controlling field.',
      examples: [null],
    }),
  },
  { ref: 'PublicConditionalSingleFieldDependency', examples: [null] },
)

export type PublicConditionalSingleFieldDependency = Static<
  typeof PublicConditionalSingleFieldDependencySchema
>

export const PublicOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the option.', examples: [null] }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The position of the option relative to others in the list.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A user-friendly label that identifies the option.',
      examples: [null],
    }),
    value: Type.String({ description: 'The actual value of the option.', examples: [null] }),
  },
  { ref: 'PublicOption', examples: [null] },
)

export type PublicOption = Static<typeof PublicOptionSchema>

export const PublicFieldTypeDefinitionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: "A detailed explanation of the field's purpose.",
        examples: [null],
      }),
    ),
    fieldType: Type.Optional(
      Type.Union(
        [
          Type.Literal('booleancheckbox'),
          Type.Literal('calculation_equation'),
          Type.Literal('checkbox'),
          Type.Literal('date'),
          Type.Literal('file'),
          Type.Literal('html'),
          Type.Literal('number'),
          Type.Literal('phonenumber'),
          Type.Literal('radio'),
          Type.Literal('select'),
          Type.Literal('text'),
          Type.Literal('textarea'),
        ],
        {
          description:
            'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
          examples: [null],
        },
      ),
    ),
    helpText: Type.Optional(
      Type.String({
        description: 'Additional information or guidance about the field.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'A user-friendly name for the field.', examples: [null] }),
    ),
    name: Type.String({
      description: 'The internal name used to identify the field.',
      examples: [null],
    }),
    options: Type.Array(PublicOptionSchema, {
      description:
        'An array of options available for the field, each defined by the PublicOption schema.',
      examples: [null],
    }),
    optionsUrl: Type.Optional(
      Type.String({ description: 'A URL that provides options for the field.', examples: [null] }),
    ),
    referencedObjectType: Type.Optional(
      Type.Literal('OWNER', {
        description:
          'The type of object that the field references, with accepted values including OWNER.',
        examples: [null],
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('bool'),
        Type.Literal('date'),
        Type.Literal('datetime'),
        Type.Literal('enumeration'),
        Type.Literal('json'),
        Type.Literal('number'),
        Type.Literal('object_coordinates'),
        Type.Literal('phone_number'),
        Type.Literal('string'),
      ],
      {
        description:
          'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
        examples: [null],
      },
    ),
  },
  { ref: 'PublicFieldTypeDefinition', examples: [null] },
)

export type PublicFieldTypeDefinition = Static<typeof PublicFieldTypeDefinitionSchema>

export const PublicInputFieldDefinitionSchema = Type.Object(
  {
    isRequired: Type.Boolean({
      description: 'Indicates whether the input field is mandatory.',
      examples: [null],
    }),
    supportedValueTypes: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('STATIC_VALUE'), Type.Literal('OBJECT_PROPERTY')], {
          examples: [null],
        }),
        {
          description:
            "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
          examples: [null],
        },
      ),
    ),
    typeDefinition: PublicFieldTypeDefinitionSchema,
  },
  { ref: 'PublicInputFieldDefinition', examples: [null] },
)

export type PublicInputFieldDefinition = Static<typeof PublicInputFieldDefinitionSchema>

export const PublicActionLabelsSchema = Type.Object(
  {
    actionCardContent: Type.Optional(
      Type.String({ description: 'Content displayed on the action card.', examples: [null] }),
    ),
    actionDescription: Type.Optional(
      Type.String({ description: 'A description of what the action does.', examples: [null] }),
    ),
    actionName: Type.String({ description: 'The name of the action.', examples: [null] }),
    appDisplayName: Type.Optional(
      Type.String({
        description: 'The display name of the application associated with the action.',
        examples: [null],
      }),
    ),
    executionRules: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Rules that govern the execution of the action.',
        examples: [null],
      }),
    ),
    inputFieldDescriptions: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Descriptions for each input field.',
        examples: [null],
      }),
    ),
    inputFieldLabels: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Labels for the input fields.',
        examples: [null],
      }),
    ),
    inputFieldOptionLabels: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.String({ examples: [null] }), { examples: [null] }),
        { description: 'Labels for the options available in input fields.', examples: [null] },
      ),
    ),
    outputFieldLabels: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Labels for the output fields.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicActionLabels', examples: [null] },
)

export type PublicActionLabels = Static<typeof PublicActionLabelsSchema>

export const PublicObjectRequestOptionsSchema = Type.Object(
  {
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectRequestOptions', examples: [null] },
)

export type PublicObjectRequestOptions = Static<typeof PublicObjectRequestOptionsSchema>

export const OptionSchema = Type.Object(
  {
    description: Type.String({
      description: 'A string providing additional details about the option.',
      examples: [null],
    }),
    displayOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
      examples: [null],
    }),
    doubleData: Type.Number({
      description: 'A numerical value associated with the option.',
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: 'A boolean indicating whether the option is hidden from the user interface.',
      examples: [null],
    }),
    label: Type.String({
      description: 'The display name of the option, shown to users. It is a string.',
      examples: [null],
    }),
    readOnly: Type.Boolean({
      description: 'A boolean indicating whether the option is read-only and cannot be modified.',
      examples: [null],
    }),
    value: Type.String({
      description: 'The internal value of the option, used in data processing. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'Option', description: 'A HubSpot property option', examples: [null] },
)

export type Option = Static<typeof OptionSchema>

export const FieldTypeDefinitionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: "A detailed explanation of the field's purpose and usage.",
        examples: [null],
      }),
    ),
    externalOptions: Type.Boolean({
      description: "Indicates whether the field's options are sourced externally.",
      examples: [null],
    }),
    externalOptionsReferenceType: Type.Optional(
      Type.String({
        description: 'Specifies the type of external reference for options.',
        examples: [null],
      }),
    ),
    fieldType: Type.Optional(
      Type.Union(
        [
          Type.Literal('booleancheckbox'),
          Type.Literal('calculation_equation'),
          Type.Literal('calculation_read_time'),
          Type.Literal('calculation_rollup'),
          Type.Literal('calculation_score'),
          Type.Literal('checkbox'),
          Type.Literal('date'),
          Type.Literal('file'),
          Type.Literal('html'),
          Type.Literal('number'),
          Type.Literal('phonenumber'),
          Type.Literal('radio'),
          Type.Literal('select'),
          Type.Literal('text'),
          Type.Literal('textarea'),
          Type.Literal('unknown'),
        ],
        {
          description:
            "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
          examples: [null],
        },
      ),
    ),
    helpText: Type.Optional(
      Type.String({
        description: 'Additional information or guidance about the field.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The user-friendly label for the field.', examples: [null] }),
    ),
    name: Type.String({ description: 'The unique identifier for the field.', examples: [null] }),
    options: Type.Array(OptionSchema, {
      description:
        'An array of options available for the field, each represented by an Option object.',
      examples: [null],
    }),
    optionsUrl: Type.Optional(
      Type.String({ description: 'A URL that provides options for the field.', examples: [null] }),
    ),
    referencedObjectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABANDONED_CART'),
          Type.Literal('ACCEPTANCE_TEST'),
          Type.Literal('AD'),
          Type.Literal('AD_ACCOUNT'),
          Type.Literal('AD_CAMPAIGN'),
          Type.Literal('AD_GROUP'),
          Type.Literal('AI_FORECAST'),
          Type.Literal('ALL_PAGES'),
          Type.Literal('APPROVAL'),
          Type.Literal('APPROVAL_STEP'),
          Type.Literal('ATTRIBUTION'),
          Type.Literal('AUDIENCE'),
          Type.Literal('AUTOMATION_JOURNEY'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW_ACTION'),
          Type.Literal('BET_ALERT'),
          Type.Literal('BET_DELIVERABLE_SERVICE'),
          Type.Literal('BLOG_LISTING_PAGE'),
          Type.Literal('BLOG_POST'),
          Type.Literal('CALL'),
          Type.Literal('CAMPAIGN'),
          Type.Literal('CAMPAIGN_BUDGET_ITEM'),
          Type.Literal('CAMPAIGN_SPEND_ITEM'),
          Type.Literal('CAMPAIGN_STEP'),
          Type.Literal('CAMPAIGN_TEMPLATE'),
          Type.Literal('CAMPAIGN_TEMPLATE_STEP'),
          Type.Literal('CART'),
          Type.Literal('CASE_STUDY'),
          Type.Literal('CHATFLOW'),
          Type.Literal('CLIP'),
          Type.Literal('CMS_URL'),
          Type.Literal('COMBO_EVENT_CONFIGURATION'),
          Type.Literal('COMMERCE_PAYMENT'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMPANY'),
          Type.Literal('CONTACT'),
          Type.Literal('CONTACT_CREATE_ATTRIBUTION'),
          Type.Literal('CONTENT'),
          Type.Literal('CONTENT_AUDIT'),
          Type.Literal('CONTENT_AUDIT_PAGE'),
          Type.Literal('CONVERSATION'),
          Type.Literal('CONVERSATION_INBOX'),
          Type.Literal('CONVERSATION_SESSION'),
          Type.Literal('CRM_OBJECTS_DUMMY_TYPE'),
          Type.Literal('CRM_PIPELINES_DUMMY_TYPE'),
          Type.Literal('CTA'),
          Type.Literal('CTA_VARIANT'),
          Type.Literal('DATA_PRIVACY_CONSENT'),
          Type.Literal('DATA_SYNC_STATE'),
          Type.Literal('DEAL'),
          Type.Literal('DEAL_CREATE_ATTRIBUTION'),
          Type.Literal('DEAL_REGISTRATION'),
          Type.Literal('DEAL_SPLIT'),
          Type.Literal('DISCOUNT'),
          Type.Literal('DISCOUNT_CODE'),
          Type.Literal('DISCOUNT_TEMPLATE'),
          Type.Literal('EMAIL'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('EXPORT'),
          Type.Literal('EXTERNAL_WEB_URL'),
          Type.Literal('FEE'),
          Type.Literal('FEEDBACK_SUBMISSION'),
          Type.Literal('FEEDBACK_SURVEY'),
          Type.Literal('FILE_MANAGER_FILE'),
          Type.Literal('FILE_MANAGER_FOLDER'),
          Type.Literal('FOLDER'),
          Type.Literal('FORECAST'),
          Type.Literal('FORM'),
          Type.Literal('FORM_SUBMISSION_INBOUNDDB'),
          Type.Literal('GOAL_TARGET'),
          Type.Literal('GOAL_TARGET_GROUP'),
          Type.Literal('GOAL_TEMPLATE'),
          Type.Literal('GSC_PROPERTY'),
          Type.Literal('HUB'),
          Type.Literal('IMPORT'),
          Type.Literal('INVOICE'),
          Type.Literal('KEYWORD'),
          Type.Literal('KNOWLEDGE_ARTICLE'),
          Type.Literal('LANDING_PAGE'),
          Type.Literal('LEAD'),
          Type.Literal('LINE_ITEM'),
          Type.Literal('MARKETING_CALENDAR'),
          Type.Literal('MARKETING_CAMPAIGN_UTM'),
          Type.Literal('MARKETING_EMAIL'),
          Type.Literal('MARKETING_EVENT'),
          Type.Literal('MARKETING_EVENT_ATTENDANCE'),
          Type.Literal('MARKETING_SMS'),
          Type.Literal('MEDIA_BRIDGE'),
          Type.Literal('MEETING_EVENT'),
          Type.Literal('MIC'),
          Type.Literal('NOTE'),
          Type.Literal('OBJECT_LIST'),
          Type.Literal('ORDER'),
          Type.Literal('OWNER'),
          Type.Literal('PARTNER_ACCOUNT'),
          Type.Literal('PARTNER_CLIENT'),
          Type.Literal('PARTNER_CLIENT_REVENUE'),
          Type.Literal('PARTNER_SERVICE'),
          Type.Literal('PAYMENT_LINK'),
          Type.Literal('PAYMENT_SCHEDULE'),
          Type.Literal('PAYMENT_SCHEDULE_INSTALLMENT'),
          Type.Literal('PERMISSIONS_TESTING'),
          Type.Literal('PLAYBOOK'),
          Type.Literal('PLAYBOOK_QUESTION'),
          Type.Literal('PLAYBOOK_SUBMISSION'),
          Type.Literal('PLAYBOOK_SUBMISSION_ANSWER'),
          Type.Literal('PLAYLIST'),
          Type.Literal('PLAYLIST_FOLDER'),
          Type.Literal('PODCAST_EPISODE'),
          Type.Literal('PORTAL'),
          Type.Literal('PORTAL_OBJECT_SYNC_MESSAGE'),
          Type.Literal('POSTAL_MAIL'),
          Type.Literal('PRIVACY_SCANNER_COOKIE'),
          Type.Literal('PRODUCT'),
          Type.Literal('PRODUCT_OR_FOLDER'),
          Type.Literal('PROPERTY_INFO'),
          Type.Literal('PROSPECTING_AGENT_CONTACT_ASSIGNMENT'),
          Type.Literal('PUBLISHING_TASK'),
          Type.Literal('QUARANTINED_SUBMISSION'),
          Type.Literal('QUOTA'),
          Type.Literal('QUOTE'),
          Type.Literal('QUOTE_FIELD'),
          Type.Literal('QUOTE_MODULE'),
          Type.Literal('QUOTE_MODULE_FIELD'),
          Type.Literal('QUOTE_TEMPLATE'),
          Type.Literal('RESTORABLE_CRM_OBJECT'),
          Type.Literal('ROSTER'),
          Type.Literal('ROSTER_MEMBER'),
          Type.Literal('SALES_DOCUMENT'),
          Type.Literal('SALES_TASK'),
          Type.Literal('SALES_WORKLOAD'),
          Type.Literal('SALESFORCE_SYNC_ERROR'),
          Type.Literal('SCHEDULING_PAGE'),
          Type.Literal('SCHEMAS_BACKEND_TEST'),
          Type.Literal('SCORE_CONFIGURATION'),
          Type.Literal('SEQUENCE'),
          Type.Literal('SEQUENCE_ENROLLMENT'),
          Type.Literal('SEQUENCE_STEP'),
          Type.Literal('SEQUENCE_STEP_ENROLLMENT'),
          Type.Literal('SERVICE'),
          Type.Literal('SITE_PAGE'),
          Type.Literal('SNIPPET'),
          Type.Literal('SOCIAL_BROADCAST'),
          Type.Literal('SOCIAL_CHANNEL'),
          Type.Literal('SOCIAL_POST'),
          Type.Literal('SOCIAL_PROFILE'),
          Type.Literal('SOX_PROTECTED_DUMMY_TYPE'),
          Type.Literal('SOX_PROTECTED_TEST_TYPE'),
          Type.Literal('SUBMISSION_TAG'),
          Type.Literal('SUBSCRIPTION'),
          Type.Literal('TASK'),
          Type.Literal('TASK_TEMPLATE'),
          Type.Literal('TAX'),
          Type.Literal('TEMPLATE'),
          Type.Literal('TICKET'),
          Type.Literal('UNKNOWN'),
          Type.Literal('UNSUBSCRIBE'),
          Type.Literal('USER'),
          Type.Literal('VIEW'),
          Type.Literal('VIEW_BLOCK'),
          Type.Literal('WEB_INTERACTIVE'),
        ],
        {
          description:
            'Indicates the type of object that the field references, with accepted values like OWNER.',
          examples: [null],
        },
      ),
    ),
    schema: Type.Union(
      [
        IntegerFieldSchemaSchema,
        LongFieldSchemaSchema,
        DoubleFieldSchemaSchema,
        StringFieldSchemaSchema,
        BooleanFieldSchemaSchema,
        ArrayFieldSchemaSchema,
        ObjectFieldSchemaSchema,
        UnknownFieldSchemaSchema,
      ],
      { description: 'Defines the structure and constraints of the field.', examples: [null] },
    ),
    type: Type.Union(
      [
        Type.Literal('bool'),
        Type.Literal('currency_number'),
        Type.Literal('date'),
        Type.Literal('datetime'),
        Type.Literal('enumeration'),
        Type.Literal('json'),
        Type.Literal('number'),
        Type.Literal('object_coordinates'),
        Type.Literal('phone_number'),
        Type.Literal('string'),
        Type.Literal('time_range'),
      ],
      {
        description:
          'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
        examples: [null],
      },
    ),
    useChirp: Type.Boolean({
      description: 'Specifies whether the field uses the Chirp feature.',
      examples: [null],
    }),
  },
  { ref: 'FieldTypeDefinition', examples: [null] },
)

export type FieldTypeDefinition = Static<typeof FieldTypeDefinitionSchema>

export const OutputFieldDefinitionSchema = Type.Object(
  { typeDefinition: FieldTypeDefinitionSchema },
  { ref: 'OutputFieldDefinition', examples: [null] },
)

export type OutputFieldDefinition = Static<typeof OutputFieldDefinitionSchema>

export const PublicActionDefinitionSchema = Type.Object(
  {
    actionUrl: Type.String({
      description: 'The URL endpoint where the action is executed. It is a string.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.Integer({
        description:
          'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
        examples: [null],
      }),
    ),
    executionRules: Type.Optional(
      Type.Array(PublicExecutionTranslationRuleSchema, {
        description:
          'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
        examples: [null],
      }),
    ),
    functions: Type.Array(PublicActionFunctionIdentifierSchema, {
      description:
        'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the action definition. It is a string.',
      examples: [null],
    }),
    inputFieldDependencies: Type.Optional(
      Type.Array(
        Type.Union(
          [PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema],
          { examples: [null] },
        ),
        {
          description:
            'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
          examples: [null],
        },
      ),
    ),
    inputFields: Type.Array(PublicInputFieldDefinitionSchema, {
      description:
        'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
      examples: [null],
    }),
    labels: Type.Record(Type.String(), PublicActionLabelsSchema, {
      description:
        'An object containing labels for the action, with each property being a PublicActionLabels object.',
      examples: [null],
    }),
    objectRequestOptions: Type.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the types of objects associated with the action.',
      examples: [null],
    }),
    outputFields: Type.Optional(
      Type.Array(OutputFieldDefinitionSchema, {
        description:
          'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
        examples: [null],
      }),
    ),
    published: Type.Boolean({
      description: 'A boolean indicating whether the action is published and available for use.',
      examples: [null],
    }),
    revisionId: Type.String({
      description:
        'The unique identifier for the current revision of the action definition. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicActionDefinition', examples: [null] },
)

export type PublicActionDefinition = Static<typeof PublicActionDefinitionSchema>

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicActionDefinitionSchema, {
      description:
        'An array of public action definitions, each represented by a PublicActionDefinition object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicActionDefinitionForwardPaging', examples: [null] },
)

export type CollectionResponsePublicActionDefinitionForwardPaging = Static<
  typeof CollectionResponsePublicActionDefinitionForwardPagingSchema
>

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = Type.Object(
  {
    results: Type.Array(PublicActionFunctionIdentifierSchema, {
      description:
        'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicActionFunctionIdentifierNoPaging', examples: [null] },
)

export type CollectionResponsePublicActionFunctionIdentifierNoPaging = Static<
  typeof CollectionResponsePublicActionFunctionIdentifierNoPagingSchema
>

export const PublicActionRevisionSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the action revision was created.',
      examples: [null],
    }),
    definition: PublicActionDefinitionSchema,
    id: Type.String({
      description: 'The unique identifier for the action revision.',
      examples: [null],
    }),
    revisionId: Type.String({
      description: 'The unique identifier for the specific revision of the action.',
      examples: [null],
    }),
  },
  { ref: 'PublicActionRevision', examples: [null] },
)

export type PublicActionRevision = Static<typeof PublicActionRevisionSchema>

export const CollectionResponsePublicActionRevisionForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicActionRevisionSchema, {
      description:
        'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicActionRevisionForwardPaging', examples: [null] },
)

export type CollectionResponsePublicActionRevisionForwardPaging = Static<
  typeof CollectionResponsePublicActionRevisionForwardPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const PublicActionFunctionSchema = Type.Object(
  {
    functionSource: Type.String({
      description: "The source code or script that defines the function's behavior.",
      examples: [null],
    }),
    functionType: Type.Union(
      [
        Type.Literal('POST_ACTION_EXECUTION'),
        Type.Literal('POST_FETCH_OPTIONS'),
        Type.Literal('PRE_ACTION_EXECUTION'),
        Type.Literal('PRE_FETCH_OPTIONS'),
      ],
      {
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        examples: [null],
      },
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the action function.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicActionFunction', examples: [null] },
)

export type PublicActionFunction = Static<typeof PublicActionFunctionSchema>

export const PublicActionDefinitionEggSchema = Type.Object(
  {
    actionUrl: Type.String({
      description: 'The URL endpoint where the action is executed.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.Integer({
        description: 'The timestamp indicating when the action was archived.',
        examples: [null],
      }),
    ),
    executionRules: Type.Optional(
      Type.Array(PublicExecutionTranslationRuleSchema, {
        description:
          'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
        examples: [null],
      }),
    ),
    functions: Type.Array(PublicActionFunctionSchema, {
      description:
        'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
      examples: [null],
    }),
    inputFieldDependencies: Type.Optional(
      Type.Array(
        Type.Union(
          [PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema],
          { examples: [null] },
        ),
        {
          description:
            'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
          examples: [null],
        },
      ),
    ),
    inputFields: Type.Array(PublicInputFieldDefinitionSchema, {
      description:
        'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
      examples: [null],
    }),
    labels: Type.Record(Type.String(), PublicActionLabelsSchema, {
      description:
        'Holds various labels associated with the action, including names and descriptions.',
      examples: [null],
    }),
    objectRequestOptions: Type.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the types of objects associated with the action.',
      examples: [null],
    }),
    outputFields: Type.Optional(
      Type.Array(OutputFieldDefinitionSchema, {
        description:
          'An array of OutputFieldDefinition objects specifying the output fields of the action.',
        examples: [null],
      }),
    ),
    published: Type.Boolean({
      description: 'Indicates whether the action is published and available for use.',
      examples: [null],
    }),
  },
  { ref: 'PublicActionDefinitionEgg', examples: [null] },
)

export type PublicActionDefinitionEgg = Static<typeof PublicActionDefinitionEggSchema>

export const PublicActionDefinitionPatchSchema = Type.Object(
  {
    actionUrl: Type.Optional(
      Type.String({
        description: 'The URL endpoint where the action is executed.',
        examples: [null],
      }),
    ),
    executionRules: Type.Optional(
      Type.Array(PublicExecutionTranslationRuleSchema, {
        description:
          'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
        examples: [null],
      }),
    ),
    inputFieldDependencies: Type.Optional(
      Type.Array(
        Type.Union(
          [PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema],
          { examples: [null] },
        ),
        {
          description:
            'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
          examples: [null],
        },
      ),
    ),
    inputFields: Type.Optional(
      Type.Array(PublicInputFieldDefinitionSchema, {
        description:
          'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
        examples: [null],
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), PublicActionLabelsSchema, {
        description: 'Contains labels for the action, including names and descriptions.',
        examples: [null],
      }),
    ),
    objectRequestOptions: Type.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the types of objects associated with the action.',
        examples: [null],
      }),
    ),
    outputFields: Type.Optional(
      Type.Array(OutputFieldDefinitionSchema, {
        description:
          'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
        examples: [null],
      }),
    ),
    published: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the action is published and available for use.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicActionDefinitionPatch', examples: [null] },
)

export type PublicActionDefinitionPatch = Static<typeof PublicActionDefinitionPatchSchema>

export const PublicActionDefinitionRequiresObjectRequestSchema = Type.Object(
  {
    requiresObject: Type.Boolean({
      description: 'Indicates whether a custom action definition requires an associated object.',
      examples: [null],
    }),
  },
  { ref: 'PublicActionDefinitionRequiresObjectRequest', examples: [null] },
)

export type PublicActionDefinitionRequiresObjectRequest = Static<
  typeof PublicActionDefinitionRequiresObjectRequestSchema
>

export const PublicActionDefinitionRequiresObjectResponseSchema = Type.Object(
  {
    requiresObject: Type.Boolean({
      description: 'Indicates whether a custom action definition requires an object.',
      examples: [null],
    }),
  },
  { ref: 'PublicActionDefinitionRequiresObjectResponse', examples: [null] },
)

export type PublicActionDefinitionRequiresObjectResponse = Static<
  typeof PublicActionDefinitionRequiresObjectResponseSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'workflows.all.delete': '',
        'workflows.all.publish': '',
        'workflows.all.read': '',
        'workflows.all.trigger': '',
        'workflows.all.write': '',
        'workflows.delete': '',
        'workflows.publish': '',
        'workflows.read': '',
        'workflows.trigger': '',
        'workflows.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'workflows.all.delete': { portal: ['public', 'private'], developer: false },
    'workflows.all.publish': { portal: ['public', 'private'], developer: false },
    'workflows.all.read': { portal: ['public', 'private'], developer: false },
    'workflows.all.trigger': { portal: ['public', 'private'], developer: false },
    'workflows.all.write': { portal: ['public', 'private'], developer: false },
    'workflows.delete': { user: ['public', 'private'], developer: false },
    'workflows.publish': { user: ['public', 'private'], developer: false },
    'workflows.read': { user: ['public', 'private'], developer: false },
    'workflows.trigger': { user: ['public', 'private'], developer: false },
    'workflows.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
