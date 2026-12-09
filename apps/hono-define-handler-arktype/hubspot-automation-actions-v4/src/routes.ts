import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const IntegerFieldSchemaSchema = type({
  'maximum?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum value allowed for the integer field.',
  ),
  'minimum?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum value allowed for the integer field.',
  ),
  type: type("'INTEGER'").describe('The type of the field, which is set to INTEGER.'),
})

export type IntegerFieldSchema = typeof IntegerFieldSchemaSchema.infer

export const LongFieldSchemaSchema = type({
  'maximum?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum value allowed for the long field.'),
  'minimum?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum value allowed for the long field.'),
  type: type("'LONG'").describe('The type of the field, which is LONG by default.'),
})

export type LongFieldSchema = typeof LongFieldSchemaSchema.infer

export const DoubleFieldSchemaSchema = type({
  'maximum?': type('number').describe('The maximum allowable value for the double field.'),
  'minimum?': type('number').describe('The minimum allowable value for the double field.'),
  type: type("'DOUBLE'").describe('Indicates the field type as DOUBLE.'),
})

export type DoubleFieldSchema = typeof DoubleFieldSchemaSchema.infer

export const StringFieldSchemaSchema = type({
  'allowedObjectTypeIds?': 'string[]',
  'format?': type(
    "'DATE' | 'DATE_TIME' | 'MONTH_AND_DAY' | 'OBJECT_COORDINATE' | 'OBJECT_PROPERTY' | 'OBJECT_TYPE' | 'TIME' | 'URI'",
  ).describe(
    'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
  ),
  type: type("'STRING'").describe(
    'Indicates that the type is a string, with the default value being STRING.',
  ),
})

export type StringFieldSchema = typeof StringFieldSchemaSchema.infer

export const BooleanFieldSchemaSchema = type({
  type: type("'BOOLEAN'").describe(
    'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
  ),
})

export type BooleanFieldSchema = typeof BooleanFieldSchemaSchema.infer

export const ObjectFieldSchemaSchema = type({
  properties: type({}).describe('Contains the properties of the object.'),
  type: type("'OBJECT'").describe("Specifies the type of the field, which is 'OBJECT' by default."),
})

export type ObjectFieldSchema = typeof ObjectFieldSchemaSchema.infer

export const UnknownFieldSchemaSchema = type({
  type: type("'UNKNOWN'").describe(
    "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
  ),
})

export type UnknownFieldSchema = typeof UnknownFieldSchemaSchema.infer

export const ArrayFieldSchemaSchema = scope({
  IntegerFieldSchemaSchema: IntegerFieldSchemaSchema,
  LongFieldSchemaSchema: LongFieldSchemaSchema,
  DoubleFieldSchemaSchema: DoubleFieldSchemaSchema,
  StringFieldSchemaSchema: StringFieldSchemaSchema,
  BooleanFieldSchemaSchema: BooleanFieldSchemaSchema,
  ObjectFieldSchemaSchema: ObjectFieldSchemaSchema,
  UnknownFieldSchemaSchema: UnknownFieldSchemaSchema,
  ArrayFieldSchemaSchema: {
    items: [
      'IntegerFieldSchemaSchema | LongFieldSchemaSchema | DoubleFieldSchemaSchema | StringFieldSchemaSchema | BooleanFieldSchemaSchema | ArrayFieldSchemaSchema | ObjectFieldSchemaSchema | UnknownFieldSchemaSchema',
      '@',
      'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
    ],
    type: ["'ARRAY'", '@', "Specifies that the field is of type 'ARRAY'."],
  },
}).export().ArrayFieldSchemaSchema

export type ArrayFieldSchema = typeof ArrayFieldSchemaSchema.infer

export const CallbackCompletionBatchRequestSchema = type({
  callbackId: type('string').describe('The unique identifier for the callback.'),
  'failureReasonType?': type('string').describe(
    'Specifies the type of failure reason for the callback completion.',
  ),
  outputFields: type({ '[string]': 'string' }).describe(
    'Holds the output fields for the callback completion.',
  ),
  typedOutputs: type({}).describe('Contains the typed outputs for the callback completion.'),
})

export type CallbackCompletionBatchRequest = typeof CallbackCompletionBatchRequestSchema.infer

export const BatchInputCallbackCompletionBatchRequestSchema = type({
  inputs: type(CallbackCompletionBatchRequestSchema)
    .array()
    .describe(
      'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
    ),
})

export type BatchInputCallbackCompletionBatchRequest =
  typeof BatchInputCallbackCompletionBatchRequestSchema.infer

export const CallbackCompletionRequestSchema = type({
  'failureReasonType?': type('string').describe(
    'Indicates the reason for the failure of a callback completion.',
  ),
  outputFields: type({ '[string]': 'string' }).describe(
    'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
  ),
  typedOutputs: type({}).describe(
    'Holds the typed outputs related to the callback, structured as an object.',
  ),
})

export type CallbackCompletionRequest = typeof CallbackCompletionRequestSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const PublicExecutionTranslationRuleSchema = type({
  conditions: type({ '[string]': type({}) }).describe(
    'Defines the conditions that must be met for the execution rule to apply.',
  ),
  labelName: type('string').describe(
    'Specifies the name of the label associated with the execution rule.',
  ),
})

export type PublicExecutionTranslationRule = typeof PublicExecutionTranslationRuleSchema.infer

export const PublicActionFunctionIdentifierSchema = type({
  functionType: type(
    "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
  ).describe(
    'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
  ),
  'id?': type('string').describe('The unique identifier for the function.'),
})

export type PublicActionFunctionIdentifier = typeof PublicActionFunctionIdentifierSchema.infer

export const PublicSingleFieldDependencySchema = type({
  controllingFieldName: type('string').describe(
    'The name of the field that controls the dependency.',
  ),
  dependencyType: type("'SINGLE_FIELD'").describe(
    "The type of dependency, with the default value being 'SINGLE_FIELD'.",
  ),
  dependentFieldNames: type('string[]').describe(
    'An array of strings representing the names of fields that are dependent on the controlling field.',
  ),
})

export type PublicSingleFieldDependency = typeof PublicSingleFieldDependencySchema.infer

export const PublicConditionalSingleFieldDependencySchema = type({
  controllingFieldName: type('string').describe(
    'The name of the field that determines the dependency.',
  ),
  controllingFieldValue: type('string').describe(
    'The value of the controlling field that triggers the dependency.',
  ),
  dependencyType: type("'CONDITIONAL_SINGLE_FIELD'").describe(
    'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
  ),
  dependentFieldNames: type('string[]').describe(
    'An array of strings representing the names of fields that are dependent on the controlling field.',
  ),
})

export type PublicConditionalSingleFieldDependency =
  typeof PublicConditionalSingleFieldDependencySchema.infer

export const PublicOptionSchema = type({
  'description?': type('string').describe('A description of the option.'),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The position of the option relative to others in the list.',
  ),
  label: type('string').describe('A user-friendly label that identifies the option.'),
  value: type('string').describe('The actual value of the option.'),
})

export type PublicOption = typeof PublicOptionSchema.infer

export const PublicFieldTypeDefinitionSchema = type({
  'description?': type('string').describe("A detailed explanation of the field's purpose."),
  'fieldType?': type(
    "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
  ).describe(
    'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
  ),
  'helpText?': type('string').describe('Additional information or guidance about the field.'),
  'label?': type('string').describe('A user-friendly name for the field.'),
  name: type('string').describe('The internal name used to identify the field.'),
  options: type(PublicOptionSchema)
    .array()
    .describe(
      'An array of options available for the field, each defined by the PublicOption schema.',
    ),
  'optionsUrl?': type('string').describe('A URL that provides options for the field.'),
  'referencedObjectType?': type("'OWNER'").describe(
    'The type of object that the field references, with accepted values including OWNER.',
  ),
  type: type(
    "'bool' | 'date' | 'datetime' | 'enumeration' | 'json' | 'number' | 'object_coordinates' | 'phone_number' | 'string'",
  ).describe(
    'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
  ),
})

export type PublicFieldTypeDefinition = typeof PublicFieldTypeDefinitionSchema.infer

export const PublicInputFieldDefinitionSchema = type({
  isRequired: type('boolean').describe('Indicates whether the input field is mandatory.'),
  'supportedValueTypes?': type("'STATIC_VALUE' | 'OBJECT_PROPERTY'")
    .array()
    .describe(
      "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
    ),
  typeDefinition: PublicFieldTypeDefinitionSchema,
})

export type PublicInputFieldDefinition = typeof PublicInputFieldDefinitionSchema.infer

export const PublicActionLabelsSchema = type({
  'actionCardContent?': type('string').describe('Content displayed on the action card.'),
  'actionDescription?': type('string').describe('A description of what the action does.'),
  actionName: type('string').describe('The name of the action.'),
  'appDisplayName?': type('string').describe(
    'The display name of the application associated with the action.',
  ),
  'executionRules?': type({ '[string]': 'string' }).describe(
    'Rules that govern the execution of the action.',
  ),
  'inputFieldDescriptions?': type({ '[string]': 'string' }).describe(
    'Descriptions for each input field.',
  ),
  'inputFieldLabels?': type({ '[string]': 'string' }).describe('Labels for the input fields.'),
  'inputFieldOptionLabels?': type({ '[string]': type({ '[string]': 'string' }) }).describe(
    'Labels for the options available in input fields.',
  ),
  'outputFieldLabels?': type({ '[string]': 'string' }).describe('Labels for the output fields.'),
})

export type PublicActionLabels = typeof PublicActionLabelsSchema.infer

export const PublicObjectRequestOptionsSchema = type({
  properties: type('string[]').describe(
    'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
  ),
})

export type PublicObjectRequestOptions = typeof PublicObjectRequestOptionsSchema.infer

export const OptionSchema = type({
  description: type('string').describe('A string providing additional details about the option.'),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order in which the option should be displayed relative to other options.',
  ),
  doubleData: type('number').describe('A numerical value associated with the option.'),
  hidden: type('boolean').describe(
    'A boolean indicating whether the option is hidden from the user interface.',
  ),
  label: type('string').describe('The display name of the option, shown to users. It is a string.'),
  readOnly: type('boolean').describe(
    'A boolean indicating whether the option is read-only and cannot be modified.',
  ),
  value: type('string').describe(
    'The internal value of the option, used in data processing. It is a string.',
  ),
}).describe('A HubSpot property option')

export type Option = typeof OptionSchema.infer

export const FieldTypeDefinitionSchema = type({
  'description?': type('string').describe(
    "A detailed explanation of the field's purpose and usage.",
  ),
  externalOptions: type('boolean').describe(
    "Indicates whether the field's options are sourced externally.",
  ),
  'externalOptionsReferenceType?': type('string').describe(
    'Specifies the type of external reference for options.',
  ),
  'fieldType?': type(
    "'booleancheckbox' | 'calculation_equation' | 'calculation_read_time' | 'calculation_rollup' | 'calculation_score' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea' | 'unknown'",
  ).describe(
    "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
  ),
  'helpText?': type('string').describe('Additional information or guidance about the field.'),
  'label?': type('string').describe('The user-friendly label for the field.'),
  name: type('string').describe('The unique identifier for the field.'),
  options: type(OptionSchema)
    .array()
    .describe('An array of options available for the field, each represented by an Option object.'),
  'optionsUrl?': type('string').describe('A URL that provides options for the field.'),
  'referencedObjectType?': type
    .enumerated(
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
    )
    .describe(
      'Indicates the type of object that the field references, with accepted values like OWNER.',
    ),
  schema: type(
    type(
      type(
        type(
          type(
            type(type(IntegerFieldSchemaSchema).or(LongFieldSchemaSchema)).or(
              DoubleFieldSchemaSchema,
            ),
          ).or(StringFieldSchemaSchema),
        ).or(BooleanFieldSchemaSchema),
      ).or(ArrayFieldSchemaSchema),
    ).or(ObjectFieldSchemaSchema),
  )
    .or(UnknownFieldSchemaSchema)
    .describe('Defines the structure and constraints of the field.'),
  type: type(
    "'bool' | 'currency_number' | 'date' | 'datetime' | 'enumeration' | 'json' | 'number' | 'object_coordinates' | 'phone_number' | 'string' | 'time_range'",
  ).describe(
    'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
  ),
  useChirp: type('boolean').describe('Specifies whether the field uses the Chirp feature.'),
})

export type FieldTypeDefinition = typeof FieldTypeDefinitionSchema.infer

export const OutputFieldDefinitionSchema = type({ typeDefinition: FieldTypeDefinitionSchema })

export type OutputFieldDefinition = typeof OutputFieldDefinitionSchema.infer

export const PublicActionDefinitionSchema = type({
  actionUrl: type('string').describe(
    'The URL endpoint where the action is executed. It is a string.',
  ),
  'archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
    ),
  'executionRules?': type(PublicExecutionTranslationRuleSchema)
    .array()
    .describe(
      'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
    ),
  functions: type(PublicActionFunctionIdentifierSchema)
    .array()
    .describe(
      'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
    ),
  id: type('string').describe('The unique identifier for the action definition. It is a string.'),
  'inputFieldDependencies?': type(
    type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
  )
    .array()
    .describe(
      'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
    ),
  inputFields: type(PublicInputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
    ),
  labels: type({ '[string]': PublicActionLabelsSchema }).describe(
    'An object containing labels for the action, with each property being a PublicActionLabels object.',
  ),
  'objectRequestOptions?': PublicObjectRequestOptionsSchema,
  objectTypes: type('string[]').describe(
    'An array of strings representing the types of objects associated with the action.',
  ),
  'outputFields?': type(OutputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
    ),
  published: type('boolean').describe(
    'A boolean indicating whether the action is published and available for use.',
  ),
  revisionId: type('string').describe(
    'The unique identifier for the current revision of the action definition. It is a string.',
  ),
})

export type PublicActionDefinition = typeof PublicActionDefinitionSchema.infer

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicActionDefinitionSchema)
    .array()
    .describe(
      'An array of public action definitions, each represented by a PublicActionDefinition object.',
    ),
})

export type CollectionResponsePublicActionDefinitionForwardPaging =
  typeof CollectionResponsePublicActionDefinitionForwardPagingSchema.infer

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = type({
  results: type(PublicActionFunctionIdentifierSchema)
    .array()
    .describe(
      'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
    ),
})

export type CollectionResponsePublicActionFunctionIdentifierNoPaging =
  typeof CollectionResponsePublicActionFunctionIdentifierNoPagingSchema.infer

export const PublicActionRevisionSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action revision was created.'),
  definition: PublicActionDefinitionSchema,
  id: type('string').describe('The unique identifier for the action revision.'),
  revisionId: type('string').describe(
    'The unique identifier for the specific revision of the action.',
  ),
})

export type PublicActionRevision = typeof PublicActionRevisionSchema.infer

export const CollectionResponsePublicActionRevisionForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicActionRevisionSchema)
    .array()
    .describe(
      'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
    ),
})

export type CollectionResponsePublicActionRevisionForwardPaging =
  typeof CollectionResponsePublicActionRevisionForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicActionFunctionSchema = type({
  functionSource: type('string').describe(
    "The source code or script that defines the function's behavior.",
  ),
  functionType: type(
    "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
  ).describe(
    'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
  ),
  'id?': type('string').describe('The unique identifier for the action function.'),
})

export type PublicActionFunction = typeof PublicActionFunctionSchema.infer

export const PublicActionDefinitionEggSchema = type({
  actionUrl: type('string').describe('The URL endpoint where the action is executed.'),
  'archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp indicating when the action was archived.'),
  'executionRules?': type(PublicExecutionTranslationRuleSchema)
    .array()
    .describe(
      'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
    ),
  functions: type(PublicActionFunctionSchema)
    .array()
    .describe(
      'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
    ),
  'inputFieldDependencies?': type(
    type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
  )
    .array()
    .describe(
      'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
    ),
  inputFields: type(PublicInputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
    ),
  labels: type({ '[string]': PublicActionLabelsSchema }).describe(
    'Holds various labels associated with the action, including names and descriptions.',
  ),
  'objectRequestOptions?': PublicObjectRequestOptionsSchema,
  objectTypes: type('string[]').describe(
    'An array of strings representing the types of objects associated with the action.',
  ),
  'outputFields?': type(OutputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of OutputFieldDefinition objects specifying the output fields of the action.',
    ),
  published: type('boolean').describe(
    'Indicates whether the action is published and available for use.',
  ),
})

export type PublicActionDefinitionEgg = typeof PublicActionDefinitionEggSchema.infer

export const PublicActionDefinitionPatchSchema = type({
  'actionUrl?': type('string').describe('The URL endpoint where the action is executed.'),
  'executionRules?': type(PublicExecutionTranslationRuleSchema)
    .array()
    .describe(
      'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
    ),
  'inputFieldDependencies?': type(
    type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
  )
    .array()
    .describe(
      'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
    ),
  'inputFields?': type(PublicInputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
    ),
  'labels?': type({ '[string]': PublicActionLabelsSchema }).describe(
    'Contains labels for the action, including names and descriptions.',
  ),
  'objectRequestOptions?': PublicObjectRequestOptionsSchema,
  'objectTypes?': type('string[]').describe(
    'An array of strings representing the types of objects associated with the action.',
  ),
  'outputFields?': type(OutputFieldDefinitionSchema)
    .array()
    .describe(
      'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
    ),
  'published?': type('boolean').describe(
    'Indicates whether the action is published and available for use.',
  ),
})

export type PublicActionDefinitionPatch = typeof PublicActionDefinitionPatchSchema.infer

export const PublicActionDefinitionRequiresObjectRequestSchema = type({
  requiresObject: type('boolean').describe(
    'Indicates whether a custom action definition requires an associated object.',
  ),
})

export type PublicActionDefinitionRequiresObjectRequest =
  typeof PublicActionDefinitionRequiresObjectRequestSchema.infer

export const PublicActionDefinitionRequiresObjectResponseSchema = type({
  requiresObject: type('boolean').describe(
    'Indicates whether a custom action definition requires an object.',
  ),
})

export type PublicActionDefinitionRequiresObjectResponse =
  typeof PublicActionDefinitionRequiresObjectResponseSchema.infer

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
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponsePublicActionDefinitionForwardPagingSchema['~standard'],
  },
})

export const postAutomationActions202609AppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PublicActionDefinitionEggSchema['~standard'] },
  response: { '~standard': PublicActionDefinitionSchema['~standard'] },
})

export const getAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PublicActionDefinitionSchema['~standard'] },
})

export const deleteAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
})

export const patchAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  json: { '~standard': PublicActionDefinitionPatchSchema['~standard'] },
  response: { '~standard': PublicActionDefinitionSchema['~standard'] },
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponsePublicActionFunctionIdentifierNoPagingSchema['~standard'],
  },
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
    response: { '~standard': PublicActionFunctionSchema['~standard'] },
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
    response: { '~standard': PublicActionFunctionIdentifierSchema['~standard'] },
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
  })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
    response: { '~standard': PublicActionFunctionSchema['~standard'] },
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
    response: { '~standard': PublicActionFunctionIdentifierSchema['~standard'] },
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      })['~standard'],
    },
  })

export const getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  response: { '~standard': PublicActionDefinitionRequiresObjectResponseSchema['~standard'] },
})

export const postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  json: { '~standard': PublicActionDefinitionRequiresObjectRequestSchema['~standard'] },
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicActionRevisionForwardPagingSchema['~standard'] },
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      definitionId: 'string',
      revisionId: 'string',
    })['~standard'],
  },
  response: { '~standard': PublicActionRevisionSchema['~standard'] },
})

export const postAutomationActionsCallbacks202609CompleteHandler = defineHandler({
  json: { '~standard': BatchInputCallbackCompletionBatchRequestSchema['~standard'] },
})

export const postAutomationActionsCallbacks202609CallbackIdCompleteHandler = defineHandler({
  param: { '~standard': type({ callbackId: 'string' })['~standard'] },
  json: { '~standard': CallbackCompletionRequestSchema['~standard'] },
})
