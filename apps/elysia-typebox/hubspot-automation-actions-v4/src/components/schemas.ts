import { t } from 'elysia'

export const IntegerFieldSchemaSchema = t.Object(
  {
    maximum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The maximum value allowed for the integer field.',
      }),
    ),
    minimum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The minimum value allowed for the integer field.',
      }),
    ),
    type: t.Literal('INTEGER', {
      example: null,
      description: 'The type of the field, which is set to INTEGER.',
      default: 'INTEGER',
    }),
  },
  { example: null, title: 'INTEGER' },
)

export const LongFieldSchemaSchema = t.Object(
  {
    maximum: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The maximum value allowed for the long field.',
      }),
    ),
    minimum: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The minimum value allowed for the long field.',
      }),
    ),
    type: t.Literal('LONG', {
      example: null,
      description: 'The type of the field, which is LONG by default.',
      default: 'LONG',
    }),
  },
  { example: null, title: 'LONG' },
)

export const DoubleFieldSchemaSchema = t.Object(
  {
    maximum: t.Optional(
      t.Number({ example: null, description: 'The maximum allowable value for the double field.' }),
    ),
    minimum: t.Optional(
      t.Number({ example: null, description: 'The minimum allowable value for the double field.' }),
    ),
    type: t.Literal('DOUBLE', {
      example: null,
      description: 'Indicates the field type as DOUBLE.',
      default: 'DOUBLE',
    }),
  },
  { example: null, title: 'DOUBLE' },
)

export const StringFieldSchemaSchema = t.Object(
  {
    allowedObjectTypeIds: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    format: t.Optional(
      t.UnionEnum(
        [
          'DATE',
          'DATE_TIME',
          'MONTH_AND_DAY',
          'OBJECT_COORDINATE',
          'OBJECT_PROPERTY',
          'OBJECT_TYPE',
          'TIME',
          'URI',
        ],
        {
          example: null,
          description:
            'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
          default: undefined,
        },
      ),
    ),
    type: t.Literal('STRING', {
      example: null,
      description: 'Indicates that the type is a string, with the default value being STRING.',
      default: 'STRING',
    }),
  },
  { example: null, title: 'STRING' },
)

export const BooleanFieldSchemaSchema = t.Object(
  {
    type: t.Literal('BOOLEAN', {
      example: null,
      description:
        'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
      default: 'BOOLEAN',
    }),
  },
  { example: null, title: 'BOOLEAN' },
)

export const ObjectFieldSchemaSchema = t.Object(
  {
    properties: t.Object(
      {},
      { example: null, description: 'Contains the properties of the object.' },
    ),
    type: t.Literal('OBJECT', {
      example: null,
      description: "Specifies the type of the field, which is 'OBJECT' by default.",
      default: 'OBJECT',
    }),
  },
  { example: null, title: 'OBJECT' },
)

export const UnknownFieldSchemaSchema = t.Object(
  {
    type: t.Literal('UNKNOWN', {
      example: null,
      description:
        "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
      default: 'UNKNOWN',
    }),
  },
  { example: null, title: 'UNKNOWN' },
)

export const ArrayFieldSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      items: t.Union(
        [
          IntegerFieldSchemaSchema,
          LongFieldSchemaSchema,
          DoubleFieldSchemaSchema,
          StringFieldSchemaSchema,
          BooleanFieldSchemaSchema,
          Self,
          ObjectFieldSchemaSchema,
          UnknownFieldSchemaSchema,
        ],
        {
          example: null,
          description:
            'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
        },
      ),
      type: t.Literal('ARRAY', {
        example: null,
        description: "Specifies that the field is of type 'ARRAY'.",
        default: 'ARRAY',
      }),
    },
    { example: null, title: 'ARRAY' },
  ),
)

export const CallbackCompletionBatchRequestSchema = t.Object(
  {
    callbackId: t.String({ example: null, description: 'The unique identifier for the callback.' }),
    failureReasonType: t.Optional(
      t.String({
        example: null,
        description: 'Specifies the type of failure reason for the callback completion.',
      }),
    ),
    outputFields: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Holds the output fields for the callback completion.',
    }),
    typedOutputs: t.Object(
      {},
      { example: null, description: 'Contains the typed outputs for the callback completion.' },
    ),
  },
  { example: null },
)

export const BatchInputCallbackCompletionBatchRequestSchema = t.Object(
  {
    inputs: t.Array(CallbackCompletionBatchRequestSchema, {
      example: null,
      description:
        'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
    }),
  },
  { example: null },
)

export const CallbackCompletionRequestSchema = t.Object(
  {
    failureReasonType: t.Optional(
      t.String({
        example: null,
        description: 'Indicates the reason for the failure of a callback completion.',
      }),
    ),
    outputFields: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
    }),
    typedOutputs: t.Object(
      {},
      {
        example: null,
        description: 'Holds the typed outputs related to the callback, structured as an object.',
      },
    ),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const PublicExecutionTranslationRuleSchema = t.Object(
  {
    conditions: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description: 'Defines the conditions that must be met for the execution rule to apply.',
    }),
    labelName: t.String({
      example: null,
      description: 'Specifies the name of the label associated with the execution rule.',
    }),
  },
  { example: null },
)

export const PublicActionFunctionIdentifierSchema = t.Object(
  {
    functionType: t.UnionEnum(
      ['POST_ACTION_EXECUTION', 'POST_FETCH_OPTIONS', 'PRE_ACTION_EXECUTION', 'PRE_FETCH_OPTIONS'],
      {
        example: null,
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        default: undefined,
      },
    ),
    id: t.Optional(
      t.String({ example: null, description: 'The unique identifier for the function.' }),
    ),
  },
  { example: null },
)

export const PublicSingleFieldDependencySchema = t.Object(
  {
    controllingFieldName: t.String({
      example: null,
      description: 'The name of the field that controls the dependency.',
    }),
    dependencyType: t.Literal('SINGLE_FIELD', {
      example: null,
      description: "The type of dependency, with the default value being 'SINGLE_FIELD'.",
      default: 'SINGLE_FIELD',
    }),
    dependentFieldNames: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the names of fields that are dependent on the controlling field.',
    }),
  },
  { example: null, title: 'SINGLE_FIELD' },
)

export const PublicConditionalSingleFieldDependencySchema = t.Object(
  {
    controllingFieldName: t.String({
      example: null,
      description: 'The name of the field that determines the dependency.',
    }),
    controllingFieldValue: t.String({
      example: null,
      description: 'The value of the controlling field that triggers the dependency.',
    }),
    dependencyType: t.Literal('CONDITIONAL_SINGLE_FIELD', {
      example: null,
      description: 'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
      default: 'CONDITIONAL_SINGLE_FIELD',
    }),
    dependentFieldNames: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the names of fields that are dependent on the controlling field.',
    }),
  },
  { example: null, title: 'CONDITIONAL_SINGLE_FIELD' },
)

export const PublicOptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the option.' }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The position of the option relative to others in the list.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A user-friendly label that identifies the option.',
    }),
    value: t.String({ example: null, description: 'The actual value of the option.' }),
  },
  { example: null },
)

export const PublicFieldTypeDefinitionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: "A detailed explanation of the field's purpose." }),
    ),
    fieldType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description:
            'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
          default: undefined,
        },
      ),
    ),
    helpText: t.Optional(
      t.String({
        example: null,
        description: 'Additional information or guidance about the field.',
      }),
    ),
    label: t.Optional(
      t.String({ example: null, description: 'A user-friendly name for the field.' }),
    ),
    name: t.String({ example: null, description: 'The internal name used to identify the field.' }),
    options: t.Array(PublicOptionSchema, {
      example: null,
      description:
        'An array of options available for the field, each defined by the PublicOption schema.',
    }),
    optionsUrl: t.Optional(
      t.String({ example: null, description: 'A URL that provides options for the field.' }),
    ),
    referencedObjectType: t.Optional(
      t.Literal('OWNER', {
        example: null,
        description:
          'The type of object that the field references, with accepted values including OWNER.',
      }),
    ),
    type: t.UnionEnum(
      [
        'bool',
        'date',
        'datetime',
        'enumeration',
        'json',
        'number',
        'object_coordinates',
        'phone_number',
        'string',
      ],
      {
        example: null,
        description:
          'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
        default: undefined,
      },
    ),
  },
  { example: null },
)

export const PublicInputFieldDefinitionSchema = t.Object(
  {
    isRequired: t.Boolean({
      example: null,
      description: 'Indicates whether the input field is mandatory.',
    }),
    supportedValueTypes: t.Optional(
      t.Array(
        t.UnionEnum(['STATIC_VALUE', 'OBJECT_PROPERTY'], { example: null, default: undefined }),
        {
          example: null,
          description:
            "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
        },
      ),
    ),
    typeDefinition: PublicFieldTypeDefinitionSchema,
  },
  { example: null },
)

export const PublicActionLabelsSchema = t.Object(
  {
    actionCardContent: t.Optional(
      t.String({ example: null, description: 'Content displayed on the action card.' }),
    ),
    actionDescription: t.Optional(
      t.String({ example: null, description: 'A description of what the action does.' }),
    ),
    actionName: t.String({ example: null, description: 'The name of the action.' }),
    appDisplayName: t.Optional(
      t.String({
        example: null,
        description: 'The display name of the application associated with the action.',
      }),
    ),
    executionRules: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Rules that govern the execution of the action.',
      }),
    ),
    inputFieldDescriptions: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Descriptions for each input field.',
      }),
    ),
    inputFieldLabels: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Labels for the input fields.',
      }),
    ),
    inputFieldOptionLabels: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.String({ example: null }), { example: null }), {
        example: null,
        description: 'Labels for the options available in input fields.',
      }),
    ),
    outputFieldLabels: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Labels for the output fields.',
      }),
    ),
  },
  { example: null },
)

export const PublicObjectRequestOptionsSchema = t.Object(
  {
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
    }),
  },
  { example: null },
)

export const OptionSchema = t.Object(
  {
    description: t.String({
      example: null,
      description: 'A string providing additional details about the option.',
    }),
    displayOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
    }),
    doubleData: t.Number({
      example: null,
      description: 'A numerical value associated with the option.',
    }),
    hidden: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is hidden from the user interface.',
    }),
    label: t.String({
      example: null,
      description: 'The display name of the option, shown to users. It is a string.',
    }),
    readOnly: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is read-only and cannot be modified.',
    }),
    value: t.String({
      example: null,
      description: 'The internal value of the option, used in data processing. It is a string.',
    }),
  },
  { example: null, description: 'A HubSpot property option' },
)

export const FieldTypeDefinitionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: "A detailed explanation of the field's purpose and usage.",
      }),
    ),
    externalOptions: t.Boolean({
      example: null,
      description: "Indicates whether the field's options are sourced externally.",
    }),
    externalOptionsReferenceType: t.Optional(
      t.String({
        example: null,
        description: 'Specifies the type of external reference for options.',
      }),
    ),
    fieldType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description:
            "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
          default: undefined,
        },
      ),
    ),
    helpText: t.Optional(
      t.String({
        example: null,
        description: 'Additional information or guidance about the field.',
      }),
    ),
    label: t.Optional(
      t.String({ example: null, description: 'The user-friendly label for the field.' }),
    ),
    name: t.String({ example: null, description: 'The unique identifier for the field.' }),
    options: t.Array(OptionSchema, {
      example: null,
      description:
        'An array of options available for the field, each represented by an Option object.',
    }),
    optionsUrl: t.Optional(
      t.String({ example: null, description: 'A URL that provides options for the field.' }),
    ),
    referencedObjectType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description:
            'Indicates the type of object that the field references, with accepted values like OWNER.',
          default: undefined,
        },
      ),
    ),
    schema: t.Union(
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
      { example: null, description: 'Defines the structure and constraints of the field.' },
    ),
    type: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
        default: undefined,
      },
    ),
    useChirp: t.Boolean({
      example: null,
      description: 'Specifies whether the field uses the Chirp feature.',
    }),
  },
  { example: null },
)

export const OutputFieldDefinitionSchema = t.Object(
  { typeDefinition: FieldTypeDefinitionSchema },
  { example: null },
)

export const PublicActionDefinitionSchema = t.Object(
  {
    actionUrl: t.String({
      example: null,
      description: 'The URL endpoint where the action is executed. It is a string.',
    }),
    archivedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
      }),
    ),
    executionRules: t.Optional(
      t.Array(PublicExecutionTranslationRuleSchema, {
        example: null,
        description:
          'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
      }),
    ),
    functions: t.Array(PublicActionFunctionIdentifierSchema, {
      example: null,
      description:
        'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the action definition. It is a string.',
    }),
    inputFieldDependencies: t.Optional(
      t.Array(
        t.Union([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema], {
          example: null,
        }),
        {
          example: null,
          description:
            'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
        },
      ),
    ),
    inputFields: t.Array(PublicInputFieldDefinitionSchema, {
      example: null,
      description:
        'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
    }),
    labels: t.Record(t.String(), PublicActionLabelsSchema, {
      example: null,
      description:
        'An object containing labels for the action, with each property being a PublicActionLabels object.',
    }),
    objectRequestOptions: t.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the types of objects associated with the action.',
    }),
    outputFields: t.Optional(
      t.Array(OutputFieldDefinitionSchema, {
        example: null,
        description:
          'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
      }),
    ),
    published: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the action is published and available for use.',
    }),
    revisionId: t.String({
      example: null,
      description:
        'The unique identifier for the current revision of the action definition. It is a string.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicActionDefinitionSchema, {
      example: null,
      description:
        'An array of public action definitions, each represented by a PublicActionDefinition object.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = t.Object(
  {
    results: t.Array(PublicActionFunctionIdentifierSchema, {
      example: null,
      description:
        'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
    }),
  },
  { example: null },
)

export const PublicActionRevisionSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the action revision was created.',
    }),
    definition: PublicActionDefinitionSchema,
    id: t.String({ example: null, description: 'The unique identifier for the action revision.' }),
    revisionId: t.String({
      example: null,
      description: 'The unique identifier for the specific revision of the action.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicActionRevisionForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicActionRevisionSchema, {
      example: null,
      description:
        'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PublicActionFunctionSchema = t.Object(
  {
    functionSource: t.String({
      example: null,
      description: "The source code or script that defines the function's behavior.",
    }),
    functionType: t.UnionEnum(
      ['POST_ACTION_EXECUTION', 'POST_FETCH_OPTIONS', 'PRE_ACTION_EXECUTION', 'PRE_FETCH_OPTIONS'],
      {
        example: null,
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        default: undefined,
      },
    ),
    id: t.Optional(
      t.String({ example: null, description: 'The unique identifier for the action function.' }),
    ),
  },
  { example: null },
)

export const PublicActionDefinitionEggSchema = t.Object(
  {
    actionUrl: t.String({
      example: null,
      description: 'The URL endpoint where the action is executed.',
    }),
    archivedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The timestamp indicating when the action was archived.',
      }),
    ),
    executionRules: t.Optional(
      t.Array(PublicExecutionTranslationRuleSchema, {
        example: null,
        description:
          'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
      }),
    ),
    functions: t.Array(PublicActionFunctionSchema, {
      example: null,
      description:
        'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
    }),
    inputFieldDependencies: t.Optional(
      t.Array(
        t.Union([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema], {
          example: null,
        }),
        {
          example: null,
          description:
            'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
        },
      ),
    ),
    inputFields: t.Array(PublicInputFieldDefinitionSchema, {
      example: null,
      description:
        'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
    }),
    labels: t.Record(t.String(), PublicActionLabelsSchema, {
      example: null,
      description:
        'Holds various labels associated with the action, including names and descriptions.',
    }),
    objectRequestOptions: t.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the types of objects associated with the action.',
    }),
    outputFields: t.Optional(
      t.Array(OutputFieldDefinitionSchema, {
        example: null,
        description:
          'An array of OutputFieldDefinition objects specifying the output fields of the action.',
      }),
    ),
    published: t.Boolean({
      example: null,
      description: 'Indicates whether the action is published and available for use.',
    }),
  },
  { example: null },
)

export const PublicActionDefinitionPatchSchema = t.Object(
  {
    actionUrl: t.Optional(
      t.String({ example: null, description: 'The URL endpoint where the action is executed.' }),
    ),
    executionRules: t.Optional(
      t.Array(PublicExecutionTranslationRuleSchema, {
        example: null,
        description:
          'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
      }),
    ),
    inputFieldDependencies: t.Optional(
      t.Array(
        t.Union([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema], {
          example: null,
        }),
        {
          example: null,
          description:
            'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
        },
      ),
    ),
    inputFields: t.Optional(
      t.Array(PublicInputFieldDefinitionSchema, {
        example: null,
        description:
          'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), PublicActionLabelsSchema, {
        example: null,
        description: 'Contains labels for the action, including names and descriptions.',
      }),
    ),
    objectRequestOptions: t.Optional(PublicObjectRequestOptionsSchema),
    objectTypes: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the types of objects associated with the action.',
      }),
    ),
    outputFields: t.Optional(
      t.Array(OutputFieldDefinitionSchema, {
        example: null,
        description:
          'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
      }),
    ),
    published: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the action is published and available for use.',
      }),
    ),
  },
  { example: null },
)

export const PublicActionDefinitionRequiresObjectRequestSchema = t.Object(
  {
    requiresObject: t.Boolean({
      example: null,
      description: 'Indicates whether a custom action definition requires an associated object.',
    }),
  },
  { example: null },
)

export const PublicActionDefinitionRequiresObjectResponseSchema = t.Object(
  {
    requiresObject: t.Boolean({
      example: null,
      description: 'Indicates whether a custom action definition requires an object.',
    }),
  },
  { example: null },
)
