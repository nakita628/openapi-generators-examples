import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IntegerFieldSchemaSchema = v.pipe(
  v.object({
    maximum: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum value allowed for the integer field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    minimum: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum value allowed for the integer field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('INTEGER'), 'INTEGER'),
      v.description('The type of the field, which is set to INTEGER.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IntegerFieldSchema = v.InferOutput<typeof IntegerFieldSchemaSchema>

export const LongFieldSchemaSchema = v.pipe(
  v.object({
    maximum: v.optional(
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
        v.description('The maximum value allowed for the long field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    minimum: v.optional(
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
        v.description('The minimum value allowed for the long field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('LONG'), 'LONG'),
      v.description('The type of the field, which is LONG by default.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type LongFieldSchema = v.InferOutput<typeof LongFieldSchemaSchema>

export const DoubleFieldSchemaSchema = v.pipe(
  v.object({
    maximum: v.optional(
      v.pipe(
        v.number(),
        v.description('The maximum allowable value for the double field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    minimum: v.optional(
      v.pipe(
        v.number(),
        v.description('The minimum allowable value for the double field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('DOUBLE'), 'DOUBLE'),
      v.description('Indicates the field type as DOUBLE.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type DoubleFieldSchema = v.InferOutput<typeof DoubleFieldSchemaSchema>

export const StringFieldSchemaSchema = v.pipe(
  v.object({
    allowedObjectTypeIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.picklist([
          'DATE',
          'DATE_TIME',
          'MONTH_AND_DAY',
          'OBJECT_COORDINATE',
          'OBJECT_PROPERTY',
          'OBJECT_TYPE',
          'TIME',
          'URI',
        ]),
        v.description(
          'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('STRING'), 'STRING'),
      v.description('Indicates that the type is a string, with the default value being STRING.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type StringFieldSchema = v.InferOutput<typeof StringFieldSchemaSchema>

export const BooleanFieldSchemaSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('BOOLEAN'), 'BOOLEAN'),
      v.description(
        'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BooleanFieldSchema = v.InferOutput<typeof BooleanFieldSchemaSchema>

export const ObjectFieldSchemaSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.partial(v.object({})),
      v.description('Contains the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('OBJECT'), 'OBJECT'),
      v.description("Specifies the type of the field, which is 'OBJECT' by default."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectFieldSchema = v.InferOutput<typeof ObjectFieldSchemaSchema>

export const UnknownFieldSchemaSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('UNKNOWN'), 'UNKNOWN'),
      v.description(
        "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type UnknownFieldSchema = v.InferOutput<typeof UnknownFieldSchemaSchema>

type ArrayFieldSchemaType = {
  items:
    | v.InferOutput<typeof IntegerFieldSchemaSchema>
    | v.InferOutput<typeof LongFieldSchemaSchema>
    | v.InferOutput<typeof DoubleFieldSchemaSchema>
    | v.InferOutput<typeof StringFieldSchemaSchema>
    | v.InferOutput<typeof BooleanFieldSchemaSchema>
    | ArrayFieldSchemaType
    | v.InferOutput<typeof ObjectFieldSchemaSchema>
    | v.InferOutput<typeof UnknownFieldSchemaSchema>
  type: 'ARRAY'
}

export const ArrayFieldSchemaSchema: v.GenericSchema<ArrayFieldSchemaType> = v.pipe(
  v.object({
    items: v.pipe(
      v.union([
        IntegerFieldSchemaSchema,
        LongFieldSchemaSchema,
        DoubleFieldSchemaSchema,
        StringFieldSchemaSchema,
        BooleanFieldSchemaSchema,
        v.lazy(() => ArrayFieldSchemaSchema),
        ObjectFieldSchemaSchema,
        UnknownFieldSchemaSchema,
      ]),
      v.description(
        'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('ARRAY'), 'ARRAY'),
      v.description("Specifies that the field is of type 'ARRAY'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ArrayFieldSchema = v.InferOutput<typeof ArrayFieldSchemaSchema>

export const CallbackCompletionBatchRequestSchema = v.pipe(
  v.object({
    callbackId: v.pipe(
      v.string(),
      v.description('The unique identifier for the callback.'),
      v.metadata({ examples: [null] }),
    ),
    failureReasonType: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the type of failure reason for the callback completion.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    outputFields: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Holds the output fields for the callback completion.'),
      v.metadata({ examples: [null] }),
    ),
    typedOutputs: v.pipe(
      v.partial(v.object({})),
      v.description('Contains the typed outputs for the callback completion.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CallbackCompletionBatchRequest = v.InferOutput<
  typeof CallbackCompletionBatchRequestSchema
>

export const BatchInputCallbackCompletionBatchRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(CallbackCompletionBatchRequestSchema),
      v.description(
        'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputCallbackCompletionBatchRequest = v.InferOutput<
  typeof BatchInputCallbackCompletionBatchRequestSchema
>

export const CallbackCompletionRequestSchema = v.pipe(
  v.object({
    failureReasonType: v.optional(
      v.pipe(
        v.string(),
        v.description('Indicates the reason for the failure of a callback completion.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    outputFields: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
      ),
      v.metadata({ examples: [null] }),
    ),
    typedOutputs: v.pipe(
      v.partial(v.object({})),
      v.description('Holds the typed outputs related to the callback, structured as an object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CallbackCompletionRequest = v.InferOutput<typeof CallbackCompletionRequestSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a direct link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const PublicExecutionTranslationRuleSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description('Defines the conditions that must be met for the execution rule to apply.'),
      v.metadata({ examples: [null] }),
    ),
    labelName: v.pipe(
      v.string(),
      v.description('Specifies the name of the label associated with the execution rule.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicExecutionTranslationRule = v.InferOutput<
  typeof PublicExecutionTranslationRuleSchema
>

export const PublicActionFunctionIdentifierSchema = v.pipe(
  v.object({
    functionType: v.pipe(
      v.picklist([
        'POST_ACTION_EXECUTION',
        'POST_FETCH_OPTIONS',
        'PRE_ACTION_EXECUTION',
        'PRE_FETCH_OPTIONS',
      ]),
      v.description(
        'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the function.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionFunctionIdentifier = v.InferOutput<
  typeof PublicActionFunctionIdentifierSchema
>

export const PublicSingleFieldDependencySchema = v.pipe(
  v.object({
    controllingFieldName: v.pipe(
      v.string(),
      v.description('The name of the field that controls the dependency.'),
      v.metadata({ examples: [null] }),
    ),
    dependencyType: v.pipe(
      v.optional(v.literal('SINGLE_FIELD'), 'SINGLE_FIELD'),
      v.description("The type of dependency, with the default value being 'SINGLE_FIELD'."),
      v.metadata({ examples: [null] }),
    ),
    dependentFieldNames: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the names of fields that are dependent on the controlling field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSingleFieldDependency = v.InferOutput<typeof PublicSingleFieldDependencySchema>

export const PublicConditionalSingleFieldDependencySchema = v.pipe(
  v.object({
    controllingFieldName: v.pipe(
      v.string(),
      v.description('The name of the field that determines the dependency.'),
      v.metadata({ examples: [null] }),
    ),
    controllingFieldValue: v.pipe(
      v.string(),
      v.description('The value of the controlling field that triggers the dependency.'),
      v.metadata({ examples: [null] }),
    ),
    dependencyType: v.pipe(
      v.optional(v.literal('CONDITIONAL_SINGLE_FIELD'), 'CONDITIONAL_SINGLE_FIELD'),
      v.description(
        'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
      ),
      v.metadata({ examples: [null] }),
    ),
    dependentFieldNames: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the names of fields that are dependent on the controlling field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicConditionalSingleFieldDependency = v.InferOutput<
  typeof PublicConditionalSingleFieldDependencySchema
>

export const PublicOptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The position of the option relative to others in the list.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A user-friendly label that identifies the option.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The actual value of the option.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicOption = v.InferOutput<typeof PublicOptionSchema>

export const PublicFieldTypeDefinitionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("A detailed explanation of the field's purpose."),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.optional(
      v.pipe(
        v.picklist([
          'booleancheckbox',
          'calculation_equation',
          'checkbox',
          'date',
          'file',
          'html',
          'number',
          'phonenumber',
          'radio',
          'select',
          'text',
          'textarea',
        ]),
        v.description(
          'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    helpText: v.optional(
      v.pipe(
        v.string(),
        v.description('Additional information or guidance about the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('A user-friendly name for the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The internal name used to identify the field.'),
      v.metadata({ examples: [null] }),
    ),
    options: v.pipe(
      v.array(PublicOptionSchema),
      v.description(
        'An array of options available for the field, each defined by the PublicOption schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
    optionsUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that provides options for the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.literal('OWNER'),
        v.description(
          'The type of object that the field references, with accepted values including OWNER.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'bool',
        'date',
        'datetime',
        'enumeration',
        'json',
        'number',
        'object_coordinates',
        'phone_number',
        'string',
      ]),
      v.description(
        'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicFieldTypeDefinition = v.InferOutput<typeof PublicFieldTypeDefinitionSchema>

export const PublicInputFieldDefinitionSchema = v.pipe(
  v.object({
    isRequired: v.pipe(
      v.boolean(),
      v.description('Indicates whether the input field is mandatory.'),
      v.metadata({ examples: [null] }),
    ),
    supportedValueTypes: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.picklist(['STATIC_VALUE', 'OBJECT_PROPERTY']), v.metadata({ examples: [null] })),
        ),
        v.description(
          "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    typeDefinition: PublicFieldTypeDefinitionSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type PublicInputFieldDefinition = v.InferOutput<typeof PublicInputFieldDefinitionSchema>

export const PublicActionLabelsSchema = v.pipe(
  v.object({
    actionCardContent: v.optional(
      v.pipe(
        v.string(),
        v.description('Content displayed on the action card.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    actionDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of what the action does.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    actionName: v.pipe(
      v.string(),
      v.description('The name of the action.'),
      v.metadata({ examples: [null] }),
    ),
    appDisplayName: v.optional(
      v.pipe(
        v.string(),
        v.description('The display name of the application associated with the action.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    executionRules: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Rules that govern the execution of the action.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputFieldDescriptions: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Descriptions for each input field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputFieldLabels: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Labels for the input fields.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputFieldOptionLabels: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Labels for the options available in input fields.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    outputFieldLabels: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Labels for the output fields.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionLabels = v.InferOutput<typeof PublicActionLabelsSchema>

export const PublicObjectRequestOptionsSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicObjectRequestOptions = v.InferOutput<typeof PublicObjectRequestOptionsSchema>

export const OptionSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('A string providing additional details about the option.'),
      v.metadata({ examples: [null] }),
    ),
    displayOrder: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer indicating the order in which the option should be displayed relative to other options.',
      ),
      v.metadata({ examples: [null] }),
    ),
    doubleData: v.pipe(
      v.number(),
      v.description('A numerical value associated with the option.'),
      v.metadata({ examples: [null] }),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the option is hidden from the user interface.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('The display name of the option, shown to users. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the option is read-only and cannot be modified.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The internal value of the option, used in data processing. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('A HubSpot property option'),
  v.metadata({ examples: [null] }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const FieldTypeDefinitionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("A detailed explanation of the field's purpose and usage."),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalOptions: v.pipe(
      v.boolean(),
      v.description("Indicates whether the field's options are sourced externally."),
      v.metadata({ examples: [null] }),
    ),
    externalOptionsReferenceType: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the type of external reference for options.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.optional(
      v.pipe(
        v.picklist([
          'booleancheckbox',
          'calculation_equation',
          'calculation_read_time',
          'calculation_rollup',
          'calculation_score',
          'checkbox',
          'date',
          'file',
          'html',
          'number',
          'phonenumber',
          'radio',
          'select',
          'text',
          'textarea',
          'unknown',
        ]),
        v.description(
          "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    helpText: v.optional(
      v.pipe(
        v.string(),
        v.description('Additional information or guidance about the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('The user-friendly label for the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The unique identifier for the field.'),
      v.metadata({ examples: [null] }),
    ),
    options: v.pipe(
      v.array(OptionSchema),
      v.description(
        'An array of options available for the field, each represented by an Option object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    optionsUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that provides options for the field.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.picklist([
          'ABANDONED_CART',
          'ACCEPTANCE_TEST',
          'AD',
          'AD_ACCOUNT',
          'AD_CAMPAIGN',
          'AD_GROUP',
          'AI_FORECAST',
          'ALL_PAGES',
          'APPROVAL',
          'APPROVAL_STEP',
          'ATTRIBUTION',
          'AUDIENCE',
          'AUTOMATION_JOURNEY',
          'AUTOMATION_PLATFORM_FLOW',
          'AUTOMATION_PLATFORM_FLOW_ACTION',
          'BET_ALERT',
          'BET_DELIVERABLE_SERVICE',
          'BLOG_LISTING_PAGE',
          'BLOG_POST',
          'CALL',
          'CAMPAIGN',
          'CAMPAIGN_BUDGET_ITEM',
          'CAMPAIGN_SPEND_ITEM',
          'CAMPAIGN_STEP',
          'CAMPAIGN_TEMPLATE',
          'CAMPAIGN_TEMPLATE_STEP',
          'CART',
          'CASE_STUDY',
          'CHATFLOW',
          'CLIP',
          'CMS_URL',
          'COMBO_EVENT_CONFIGURATION',
          'COMMERCE_PAYMENT',
          'COMMUNICATION',
          'COMPANY',
          'CONTACT',
          'CONTACT_CREATE_ATTRIBUTION',
          'CONTENT',
          'CONTENT_AUDIT',
          'CONTENT_AUDIT_PAGE',
          'CONVERSATION',
          'CONVERSATION_INBOX',
          'CONVERSATION_SESSION',
          'CRM_OBJECTS_DUMMY_TYPE',
          'CRM_PIPELINES_DUMMY_TYPE',
          'CTA',
          'CTA_VARIANT',
          'DATA_PRIVACY_CONSENT',
          'DATA_SYNC_STATE',
          'DEAL',
          'DEAL_CREATE_ATTRIBUTION',
          'DEAL_REGISTRATION',
          'DEAL_SPLIT',
          'DISCOUNT',
          'DISCOUNT_CODE',
          'DISCOUNT_TEMPLATE',
          'EMAIL',
          'ENGAGEMENT',
          'EXPORT',
          'EXTERNAL_WEB_URL',
          'FEE',
          'FEEDBACK_SUBMISSION',
          'FEEDBACK_SURVEY',
          'FILE_MANAGER_FILE',
          'FILE_MANAGER_FOLDER',
          'FOLDER',
          'FORECAST',
          'FORM',
          'FORM_SUBMISSION_INBOUNDDB',
          'GOAL_TARGET',
          'GOAL_TARGET_GROUP',
          'GOAL_TEMPLATE',
          'GSC_PROPERTY',
          'HUB',
          'IMPORT',
          'INVOICE',
          'KEYWORD',
          'KNOWLEDGE_ARTICLE',
          'LANDING_PAGE',
          'LEAD',
          'LINE_ITEM',
          'MARKETING_CALENDAR',
          'MARKETING_CAMPAIGN_UTM',
          'MARKETING_EMAIL',
          'MARKETING_EVENT',
          'MARKETING_EVENT_ATTENDANCE',
          'MARKETING_SMS',
          'MEDIA_BRIDGE',
          'MEETING_EVENT',
          'MIC',
          'NOTE',
          'OBJECT_LIST',
          'ORDER',
          'OWNER',
          'PARTNER_ACCOUNT',
          'PARTNER_CLIENT',
          'PARTNER_CLIENT_REVENUE',
          'PARTNER_SERVICE',
          'PAYMENT_LINK',
          'PAYMENT_SCHEDULE',
          'PAYMENT_SCHEDULE_INSTALLMENT',
          'PERMISSIONS_TESTING',
          'PLAYBOOK',
          'PLAYBOOK_QUESTION',
          'PLAYBOOK_SUBMISSION',
          'PLAYBOOK_SUBMISSION_ANSWER',
          'PLAYLIST',
          'PLAYLIST_FOLDER',
          'PODCAST_EPISODE',
          'PORTAL',
          'PORTAL_OBJECT_SYNC_MESSAGE',
          'POSTAL_MAIL',
          'PRIVACY_SCANNER_COOKIE',
          'PRODUCT',
          'PRODUCT_OR_FOLDER',
          'PROPERTY_INFO',
          'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
          'PUBLISHING_TASK',
          'QUARANTINED_SUBMISSION',
          'QUOTA',
          'QUOTE',
          'QUOTE_FIELD',
          'QUOTE_MODULE',
          'QUOTE_MODULE_FIELD',
          'QUOTE_TEMPLATE',
          'RESTORABLE_CRM_OBJECT',
          'ROSTER',
          'ROSTER_MEMBER',
          'SALES_DOCUMENT',
          'SALES_TASK',
          'SALES_WORKLOAD',
          'SALESFORCE_SYNC_ERROR',
          'SCHEDULING_PAGE',
          'SCHEMAS_BACKEND_TEST',
          'SCORE_CONFIGURATION',
          'SEQUENCE',
          'SEQUENCE_ENROLLMENT',
          'SEQUENCE_STEP',
          'SEQUENCE_STEP_ENROLLMENT',
          'SERVICE',
          'SITE_PAGE',
          'SNIPPET',
          'SOCIAL_BROADCAST',
          'SOCIAL_CHANNEL',
          'SOCIAL_POST',
          'SOCIAL_PROFILE',
          'SOX_PROTECTED_DUMMY_TYPE',
          'SOX_PROTECTED_TEST_TYPE',
          'SUBMISSION_TAG',
          'SUBSCRIPTION',
          'TASK',
          'TASK_TEMPLATE',
          'TAX',
          'TEMPLATE',
          'TICKET',
          'UNKNOWN',
          'UNSUBSCRIBE',
          'USER',
          'VIEW',
          'VIEW_BLOCK',
          'WEB_INTERACTIVE',
        ]),
        v.description(
          'Indicates the type of object that the field references, with accepted values like OWNER.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    schema: v.pipe(
      v.union([
        IntegerFieldSchemaSchema,
        LongFieldSchemaSchema,
        DoubleFieldSchemaSchema,
        StringFieldSchemaSchema,
        BooleanFieldSchemaSchema,
        ArrayFieldSchemaSchema,
        ObjectFieldSchemaSchema,
        UnknownFieldSchemaSchema,
      ]),
      v.description('Defines the structure and constraints of the field.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.picklist([
        'bool',
        'currency_number',
        'date',
        'datetime',
        'enumeration',
        'json',
        'number',
        'object_coordinates',
        'phone_number',
        'string',
        'time_range',
      ]),
      v.description(
        'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    useChirp: v.pipe(
      v.boolean(),
      v.description('Specifies whether the field uses the Chirp feature.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FieldTypeDefinition = v.InferOutput<typeof FieldTypeDefinitionSchema>

export const OutputFieldDefinitionSchema = v.pipe(
  v.object({ typeDefinition: FieldTypeDefinitionSchema }),
  v.metadata({ examples: [null] }),
)

export type OutputFieldDefinition = v.InferOutput<typeof OutputFieldDefinitionSchema>

export const PublicActionDefinitionSchema = v.pipe(
  v.object({
    actionUrl: v.pipe(
      v.string(),
      v.description('The URL endpoint where the action is executed. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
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
          'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    executionRules: v.optional(
      v.pipe(
        v.array(PublicExecutionTranslationRuleSchema),
        v.description(
          'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    functions: v.pipe(
      v.array(PublicActionFunctionIdentifierSchema),
      v.description(
        'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the action definition. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    inputFieldDependencies: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicSingleFieldDependencySchema,
              PublicConditionalSingleFieldDependencySchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputFields: v.pipe(
      v.array(PublicInputFieldDefinitionSchema),
      v.description(
        'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    labels: v.pipe(
      v.record(v.string(), PublicActionLabelsSchema),
      v.description(
        'An object containing labels for the action, with each property being a PublicActionLabels object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectRequestOptions: v.optional(PublicObjectRequestOptionsSchema),
    objectTypes: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the types of objects associated with the action.',
      ),
      v.metadata({ examples: [null] }),
    ),
    outputFields: v.optional(
      v.pipe(
        v.array(OutputFieldDefinitionSchema),
        v.description(
          'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the action is published and available for use.'),
      v.metadata({ examples: [null] }),
    ),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the current revision of the action definition. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionDefinition = v.InferOutput<typeof PublicActionDefinitionSchema>

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicActionDefinitionSchema),
      v.description(
        'An array of public action definitions, each represented by a PublicActionDefinition object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicActionDefinitionForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicActionDefinitionForwardPagingSchema
>

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicActionFunctionIdentifierSchema),
      v.description(
        'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicActionFunctionIdentifierNoPaging = v.InferOutput<
  typeof CollectionResponsePublicActionFunctionIdentifierNoPagingSchema
>

export const PublicActionRevisionSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the action revision was created.'),
      v.metadata({ examples: [null] }),
    ),
    definition: PublicActionDefinitionSchema,
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the action revision.'),
      v.metadata({ examples: [null] }),
    ),
    revisionId: v.pipe(
      v.string(),
      v.description('The unique identifier for the specific revision of the action.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionRevision = v.InferOutput<typeof PublicActionRevisionSchema>

export const CollectionResponsePublicActionRevisionForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicActionRevisionSchema),
      v.description(
        'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicActionRevisionForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicActionRevisionForwardPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicActionFunctionSchema = v.pipe(
  v.object({
    functionSource: v.pipe(
      v.string(),
      v.description("The source code or script that defines the function's behavior."),
      v.metadata({ examples: [null] }),
    ),
    functionType: v.pipe(
      v.picklist([
        'POST_ACTION_EXECUTION',
        'POST_FETCH_OPTIONS',
        'PRE_ACTION_EXECUTION',
        'PRE_FETCH_OPTIONS',
      ]),
      v.description(
        'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the action function.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionFunction = v.InferOutput<typeof PublicActionFunctionSchema>

export const PublicActionDefinitionEggSchema = v.pipe(
  v.object({
    actionUrl: v.pipe(
      v.string(),
      v.description('The URL endpoint where the action is executed.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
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
        v.description('The timestamp indicating when the action was archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    executionRules: v.optional(
      v.pipe(
        v.array(PublicExecutionTranslationRuleSchema),
        v.description(
          'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    functions: v.pipe(
      v.array(PublicActionFunctionSchema),
      v.description(
        'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
      ),
      v.metadata({ examples: [null] }),
    ),
    inputFieldDependencies: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicSingleFieldDependencySchema,
              PublicConditionalSingleFieldDependencySchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputFields: v.pipe(
      v.array(PublicInputFieldDefinitionSchema),
      v.description(
        'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
      ),
      v.metadata({ examples: [null] }),
    ),
    labels: v.pipe(
      v.record(v.string(), PublicActionLabelsSchema),
      v.description(
        'Holds various labels associated with the action, including names and descriptions.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectRequestOptions: v.optional(PublicObjectRequestOptionsSchema),
    objectTypes: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the types of objects associated with the action.',
      ),
      v.metadata({ examples: [null] }),
    ),
    outputFields: v.optional(
      v.pipe(
        v.array(OutputFieldDefinitionSchema),
        v.description(
          'An array of OutputFieldDefinition objects specifying the output fields of the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('Indicates whether the action is published and available for use.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionDefinitionEgg = v.InferOutput<typeof PublicActionDefinitionEggSchema>

export const PublicActionDefinitionPatchSchema = v.pipe(
  v.partial(
    v.object({
      actionUrl: v.pipe(
        v.string(),
        v.description('The URL endpoint where the action is executed.'),
        v.metadata({ examples: [null] }),
      ),
      executionRules: v.pipe(
        v.array(PublicExecutionTranslationRuleSchema),
        v.description(
          'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      inputFieldDependencies: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicSingleFieldDependencySchema,
              PublicConditionalSingleFieldDependencySchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
        ),
        v.metadata({ examples: [null] }),
      ),
      inputFields: v.pipe(
        v.array(PublicInputFieldDefinitionSchema),
        v.description(
          'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      labels: v.pipe(
        v.record(v.string(), PublicActionLabelsSchema),
        v.description('Contains labels for the action, including names and descriptions.'),
        v.metadata({ examples: [null] }),
      ),
      objectRequestOptions: PublicObjectRequestOptionsSchema,
      objectTypes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the types of objects associated with the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
      outputFields: v.pipe(
        v.array(OutputFieldDefinitionSchema),
        v.description(
          'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      published: v.pipe(
        v.boolean(),
        v.description('Indicates whether the action is published and available for use.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicActionDefinitionPatch = v.InferOutput<typeof PublicActionDefinitionPatchSchema>

export const PublicActionDefinitionRequiresObjectRequestSchema = v.pipe(
  v.object({
    requiresObject: v.pipe(
      v.boolean(),
      v.description('Indicates whether a custom action definition requires an associated object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionDefinitionRequiresObjectRequest = v.InferOutput<
  typeof PublicActionDefinitionRequiresObjectRequestSchema
>

export const PublicActionDefinitionRequiresObjectResponseSchema = v.pipe(
  v.object({
    requiresObject: v.pipe(
      v.boolean(),
      v.description('Indicates whether a custom action definition requires an object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicActionDefinitionRequiresObjectResponse = v.InferOutput<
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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAutomationActions202609AppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.object({
    after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ examples: [null], default: false }),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  response: CollectionResponsePublicActionDefinitionForwardPagingSchema,
})

export const postAutomationActions202609AppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicActionDefinitionEggSchema,
  response: PublicActionDefinitionSchema,
})

export const getAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ examples: [null], default: false }),
    ),
  }),
  response: PublicActionDefinitionSchema,
})

export const deleteAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PublicActionDefinitionPatchSchema,
  response: PublicActionDefinitionSchema,
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: PublicActionFunctionSchema,
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: PublicActionFunctionIdentifierSchema,
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
  })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: PublicActionFunctionSchema,
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: PublicActionFunctionIdentifierSchema,
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      functionType: v.pipe(
        v.picklist([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]),
        v.metadata({ examples: [null] }),
      ),
    }),
  })

export const getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: PublicActionDefinitionRequiresObjectResponseSchema,
})

export const postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PublicActionDefinitionRequiresObjectRequestSchema,
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicActionRevisionForwardPagingSchema,
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: PublicActionRevisionSchema,
})

export const postAutomationActionsCallbacks202609CompleteHandler = defineHandler({
  json: BatchInputCallbackCompletionBatchRequestSchema,
})

export const postAutomationActionsCallbacks202609CallbackIdCompleteHandler = defineHandler({
  param: v.object({ callbackId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: CallbackCompletionRequestSchema,
})
