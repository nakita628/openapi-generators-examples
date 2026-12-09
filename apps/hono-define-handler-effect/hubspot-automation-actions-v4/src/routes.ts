import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IntegerFieldSchemaSchema = Schema.Struct({
  maximum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum value allowed for the integer field.',
      jsonSchemaExamples: [null],
    }),
  ),
  minimum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum value allowed for the integer field.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('INTEGER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INTEGER')))
    .annotate({
      description: 'The type of the field, which is set to INTEGER.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type IntegerFieldSchema = Schema.Schema.Type<typeof IntegerFieldSchemaSchema>

export const LongFieldSchemaSchema = Schema.Struct({
  maximum: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The maximum value allowed for the long field.',
        jsonSchemaExamples: [null],
      }),
  ),
  minimum: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The minimum value allowed for the long field.',
        jsonSchemaExamples: [null],
      }),
  ),
  type: Schema.Literal('LONG')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LONG')))
    .annotate({
      description: 'The type of the field, which is LONG by default.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type LongFieldSchema = Schema.Schema.Type<typeof LongFieldSchemaSchema>

export const DoubleFieldSchemaSchema = Schema.Struct({
  maximum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum allowable value for the double field.',
      jsonSchemaExamples: [null],
    }),
  ),
  minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum allowable value for the double field.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('DOUBLE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DOUBLE')))
    .annotate({ description: 'Indicates the field type as DOUBLE.', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type DoubleFieldSchema = Schema.Schema.Type<typeof DoubleFieldSchemaSchema>

export const StringFieldSchemaSchema = Schema.Struct({
  allowedObjectTypeIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'DATE',
      'DATE_TIME',
      'MONTH_AND_DAY',
      'OBJECT_COORDINATE',
      'OBJECT_PROPERTY',
      'OBJECT_TYPE',
      'TIME',
      'URI',
    ]).annotate({
      description:
        'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('STRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('STRING')))
    .annotate({
      description: 'Indicates that the type is a string, with the default value being STRING.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type StringFieldSchema = Schema.Schema.Type<typeof StringFieldSchemaSchema>

export const BooleanFieldSchemaSchema = Schema.Struct({
  type: Schema.Literal('BOOLEAN')
    .pipe(Schema.withDecodingDefault(Effect.succeed('BOOLEAN')))
    .annotate({
      description:
        'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type BooleanFieldSchema = Schema.Schema.Type<typeof BooleanFieldSchemaSchema>

export const ObjectFieldSchemaSchema = Schema.Struct({
  properties: Schema.Struct({}).annotate({
    description: 'Contains the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('OBJECT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('OBJECT')))
    .annotate({
      description: "Specifies the type of the field, which is 'OBJECT' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectFieldSchema = Schema.Schema.Type<typeof ObjectFieldSchemaSchema>

export const UnknownFieldSchemaSchema = Schema.Struct({
  type: Schema.Literal('UNKNOWN')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNKNOWN')))
    .annotate({
      description:
        "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type UnknownFieldSchema = Schema.Schema.Type<typeof UnknownFieldSchemaSchema>

type ArrayFieldSchemaType = {
  items:
    | Schema.Schema.Type<typeof IntegerFieldSchemaSchema>
    | Schema.Schema.Type<typeof LongFieldSchemaSchema>
    | Schema.Schema.Type<typeof DoubleFieldSchemaSchema>
    | Schema.Schema.Type<typeof StringFieldSchemaSchema>
    | Schema.Schema.Type<typeof BooleanFieldSchemaSchema>
    | ArrayFieldSchemaType
    | Schema.Schema.Type<typeof ObjectFieldSchemaSchema>
    | Schema.Schema.Type<typeof UnknownFieldSchemaSchema>
  type: 'ARRAY'
}

export const ArrayFieldSchemaSchema: Schema.Codec<ArrayFieldSchemaType, unknown> = Schema.Struct({
  items: Schema.Union([
    IntegerFieldSchemaSchema,
    LongFieldSchemaSchema,
    DoubleFieldSchemaSchema,
    StringFieldSchemaSchema,
    BooleanFieldSchemaSchema,
    Schema.suspend(() => ArrayFieldSchemaSchema),
    ObjectFieldSchemaSchema,
    UnknownFieldSchemaSchema,
  ]).annotate({
    description:
      'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('ARRAY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ARRAY')))
    .annotate({
      description: "Specifies that the field is of type 'ARRAY'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ArrayFieldSchema = Schema.Schema.Type<typeof ArrayFieldSchemaSchema>

export const CallbackCompletionBatchRequestSchema = Schema.Struct({
  callbackId: Schema.String.annotate({
    description: 'The unique identifier for the callback.',
    jsonSchemaExamples: [null],
  }),
  failureReasonType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the type of failure reason for the callback completion.',
      jsonSchemaExamples: [null],
    }),
  ),
  outputFields: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Holds the output fields for the callback completion.',
    jsonSchemaExamples: [null],
  }),
  typedOutputs: Schema.Struct({}).annotate({
    description: 'Contains the typed outputs for the callback completion.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CallbackCompletionBatchRequest = Schema.Schema.Type<
  typeof CallbackCompletionBatchRequestSchema
>

export const BatchInputCallbackCompletionBatchRequestSchema = Schema.Struct({
  inputs: Schema.Array(CallbackCompletionBatchRequestSchema).annotate({
    description:
      'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputCallbackCompletionBatchRequest = Schema.Schema.Type<
  typeof BatchInputCallbackCompletionBatchRequestSchema
>

export const CallbackCompletionRequestSchema = Schema.Struct({
  failureReasonType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the reason for the failure of a callback completion.',
      jsonSchemaExamples: [null],
    }),
  ),
  outputFields: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
    jsonSchemaExamples: [null],
  }),
  typedOutputs: Schema.Struct({}).annotate({
    description: 'Holds the typed outputs related to the callback, structured as an object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CallbackCompletionRequest = Schema.Schema.Type<typeof CallbackCompletionRequestSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const PublicExecutionTranslationRuleSchema = Schema.Struct({
  conditions: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Defines the conditions that must be met for the execution rule to apply.',
    jsonSchemaExamples: [null],
  }),
  labelName: Schema.String.annotate({
    description: 'Specifies the name of the label associated with the execution rule.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicExecutionTranslationRule = Schema.Schema.Type<
  typeof PublicExecutionTranslationRuleSchema
>

export const PublicActionFunctionIdentifierSchema = Schema.Struct({
  functionType: Schema.Literals([
    'POST_ACTION_EXECUTION',
    'POST_FETCH_OPTIONS',
    'PRE_ACTION_EXECUTION',
    'PRE_FETCH_OPTIONS',
  ]).annotate({
    description:
      'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the function.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionFunctionIdentifier = Schema.Schema.Type<
  typeof PublicActionFunctionIdentifierSchema
>

export const PublicSingleFieldDependencySchema = Schema.Struct({
  controllingFieldName: Schema.String.annotate({
    description: 'The name of the field that controls the dependency.',
    jsonSchemaExamples: [null],
  }),
  dependencyType: Schema.Literal('SINGLE_FIELD')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SINGLE_FIELD')))
    .annotate({
      description: "The type of dependency, with the default value being 'SINGLE_FIELD'.",
      jsonSchemaExamples: [null],
    }),
  dependentFieldNames: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the names of fields that are dependent on the controlling field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSingleFieldDependency = Schema.Schema.Type<
  typeof PublicSingleFieldDependencySchema
>

export const PublicConditionalSingleFieldDependencySchema = Schema.Struct({
  controllingFieldName: Schema.String.annotate({
    description: 'The name of the field that determines the dependency.',
    jsonSchemaExamples: [null],
  }),
  controllingFieldValue: Schema.String.annotate({
    description: 'The value of the controlling field that triggers the dependency.',
    jsonSchemaExamples: [null],
  }),
  dependencyType: Schema.Literal('CONDITIONAL_SINGLE_FIELD')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONDITIONAL_SINGLE_FIELD')))
    .annotate({
      description: 'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
      jsonSchemaExamples: [null],
    }),
  dependentFieldNames: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the names of fields that are dependent on the controlling field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicConditionalSingleFieldDependency = Schema.Schema.Type<
  typeof PublicConditionalSingleFieldDependencySchema
>

export const PublicOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The position of the option relative to others in the list.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A user-friendly label that identifies the option.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The actual value of the option.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicOption = Schema.Schema.Type<typeof PublicOptionSchema>

export const PublicFieldTypeDefinitionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A detailed explanation of the field's purpose.",
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
      jsonSchemaExamples: [null],
    }),
  ),
  helpText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional information or guidance about the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A user-friendly name for the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The internal name used to identify the field.',
    jsonSchemaExamples: [null],
  }),
  options: Schema.Array(PublicOptionSchema).annotate({
    description:
      'An array of options available for the field, each defined by the PublicOption schema.',
    jsonSchemaExamples: [null],
  }),
  optionsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that provides options for the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  referencedObjectType: Schema.optionalKey(
    Schema.Literal('OWNER').annotate({
      description:
        'The type of object that the field references, with accepted values including OWNER.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals([
    'bool',
    'date',
    'datetime',
    'enumeration',
    'json',
    'number',
    'object_coordinates',
    'phone_number',
    'string',
  ]).annotate({
    description:
      'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicFieldTypeDefinition = Schema.Schema.Type<typeof PublicFieldTypeDefinitionSchema>

export const PublicInputFieldDefinitionSchema = Schema.Struct({
  isRequired: Schema.Boolean.annotate({
    description: 'Indicates whether the input field is mandatory.',
    jsonSchemaExamples: [null],
  }),
  supportedValueTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['STATIC_VALUE', 'OBJECT_PROPERTY']).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
      jsonSchemaExamples: [null],
    }),
  ),
  typeDefinition: PublicFieldTypeDefinitionSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PublicInputFieldDefinition = Schema.Schema.Type<typeof PublicInputFieldDefinitionSchema>

export const PublicActionLabelsSchema = Schema.Struct({
  actionCardContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content displayed on the action card.',
      jsonSchemaExamples: [null],
    }),
  ),
  actionDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of what the action does.',
      jsonSchemaExamples: [null],
    }),
  ),
  actionName: Schema.String.annotate({
    description: 'The name of the action.',
    jsonSchemaExamples: [null],
  }),
  appDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the application associated with the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  executionRules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Rules that govern the execution of the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFieldDescriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Descriptions for each input field.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFieldLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Labels for the input fields.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFieldOptionLabels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        { jsonSchemaExamples: [null] },
      ),
    ).annotate({
      description: 'Labels for the options available in input fields.',
      jsonSchemaExamples: [null],
    }),
  ),
  outputFieldLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Labels for the output fields.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionLabels = Schema.Schema.Type<typeof PublicActionLabelsSchema>

export const PublicObjectRequestOptionsSchema = Schema.Struct({
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicObjectRequestOptions = Schema.Schema.Type<typeof PublicObjectRequestOptionsSchema>

export const OptionSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'A string providing additional details about the option.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the order in which the option should be displayed relative to other options.',
    jsonSchemaExamples: [null],
  }),
  doubleData: Schema.Number.annotate({
    description: 'A numerical value associated with the option.',
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is hidden from the user interface.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'The display name of the option, shown to users. It is a string.',
    jsonSchemaExamples: [null],
  }),
  readOnly: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is read-only and cannot be modified.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The internal value of the option, used in data processing. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A HubSpot property option', jsonSchemaExamples: [null] })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const FieldTypeDefinitionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A detailed explanation of the field's purpose and usage.",
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.Boolean.annotate({
    description: "Indicates whether the field's options are sourced externally.",
    jsonSchemaExamples: [null],
  }),
  externalOptionsReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the type of external reference for options.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
      jsonSchemaExamples: [null],
    }),
  ),
  helpText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional information or guidance about the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-friendly label for the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The unique identifier for the field.',
    jsonSchemaExamples: [null],
  }),
  options: Schema.Array(OptionSchema).annotate({
    description:
      'An array of options available for the field, each represented by an Option object.',
    jsonSchemaExamples: [null],
  }),
  optionsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that provides options for the field.',
      jsonSchemaExamples: [null],
    }),
  ),
  referencedObjectType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Indicates the type of object that the field references, with accepted values like OWNER.',
      jsonSchemaExamples: [null],
    }),
  ),
  schema: Schema.Union([
    IntegerFieldSchemaSchema,
    LongFieldSchemaSchema,
    DoubleFieldSchemaSchema,
    StringFieldSchemaSchema,
    BooleanFieldSchemaSchema,
    ArrayFieldSchemaSchema,
    ObjectFieldSchemaSchema,
    UnknownFieldSchemaSchema,
  ]).annotate({
    description: 'Defines the structure and constraints of the field.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
    jsonSchemaExamples: [null],
  }),
  useChirp: Schema.Boolean.annotate({
    description: 'Specifies whether the field uses the Chirp feature.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FieldTypeDefinition = Schema.Schema.Type<typeof FieldTypeDefinitionSchema>

export const OutputFieldDefinitionSchema = Schema.Struct({
  typeDefinition: FieldTypeDefinitionSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type OutputFieldDefinition = Schema.Schema.Type<typeof OutputFieldDefinitionSchema>

export const PublicActionDefinitionSchema = Schema.Struct({
  actionUrl: Schema.String.annotate({
    description: 'The URL endpoint where the action is executed. It is a string.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  executionRules: Schema.optionalKey(
    Schema.Array(PublicExecutionTranslationRuleSchema).annotate({
      description:
        'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
      jsonSchemaExamples: [null],
    }),
  ),
  functions: Schema.Array(PublicActionFunctionIdentifierSchema).annotate({
    description:
      'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the action definition. It is a string.',
    jsonSchemaExamples: [null],
  }),
  inputFieldDependencies: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PublicSingleFieldDependencySchema,
        PublicConditionalSingleFieldDependencySchema,
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFields: Schema.Array(PublicInputFieldDefinitionSchema).annotate({
    description:
      'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
    jsonSchemaExamples: [null],
  }),
  labels: Schema.Record(Schema.String, PublicActionLabelsSchema).annotate({
    description:
      'An object containing labels for the action, with each property being a PublicActionLabels object.',
    jsonSchemaExamples: [null],
  }),
  objectRequestOptions: Schema.optionalKey(PublicObjectRequestOptionsSchema),
  objectTypes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the types of objects associated with the action.',
    jsonSchemaExamples: [null],
  }),
  outputFields: Schema.optionalKey(
    Schema.Array(OutputFieldDefinitionSchema).annotate({
      description:
        'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
      jsonSchemaExamples: [null],
    }),
  ),
  published: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the action is published and available for use.',
    jsonSchemaExamples: [null],
  }),
  revisionId: Schema.String.annotate({
    description:
      'The unique identifier for the current revision of the action definition. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionDefinition = Schema.Schema.Type<typeof PublicActionDefinitionSchema>

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicActionDefinitionSchema).annotate({
    description:
      'An array of public action definitions, each represented by a PublicActionDefinition object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicActionDefinitionForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicActionDefinitionForwardPagingSchema
>

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicActionFunctionIdentifierSchema).annotate({
    description:
      'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicActionFunctionIdentifierNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicActionFunctionIdentifierNoPagingSchema
>

export const PublicActionRevisionSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the action revision was created.',
    jsonSchemaExamples: [null],
  }),
  definition: PublicActionDefinitionSchema,
  id: Schema.String.annotate({
    description: 'The unique identifier for the action revision.',
    jsonSchemaExamples: [null],
  }),
  revisionId: Schema.String.annotate({
    description: 'The unique identifier for the specific revision of the action.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionRevision = Schema.Schema.Type<typeof PublicActionRevisionSchema>

export const CollectionResponsePublicActionRevisionForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicActionRevisionSchema).annotate({
    description:
      'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicActionRevisionForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicActionRevisionForwardPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PublicActionFunctionSchema = Schema.Struct({
  functionSource: Schema.String.annotate({
    description: "The source code or script that defines the function's behavior.",
    jsonSchemaExamples: [null],
  }),
  functionType: Schema.Literals([
    'POST_ACTION_EXECUTION',
    'POST_FETCH_OPTIONS',
    'PRE_ACTION_EXECUTION',
    'PRE_FETCH_OPTIONS',
  ]).annotate({
    description:
      'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the action function.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionFunction = Schema.Schema.Type<typeof PublicActionFunctionSchema>

export const PublicActionDefinitionEggSchema = Schema.Struct({
  actionUrl: Schema.String.annotate({
    description: 'The URL endpoint where the action is executed.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The timestamp indicating when the action was archived.',
        jsonSchemaExamples: [null],
      }),
  ),
  executionRules: Schema.optionalKey(
    Schema.Array(PublicExecutionTranslationRuleSchema).annotate({
      description:
        'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  functions: Schema.Array(PublicActionFunctionSchema).annotate({
    description:
      'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
    jsonSchemaExamples: [null],
  }),
  inputFieldDependencies: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PublicSingleFieldDependencySchema,
        PublicConditionalSingleFieldDependencySchema,
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFields: Schema.Array(PublicInputFieldDefinitionSchema).annotate({
    description:
      'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
    jsonSchemaExamples: [null],
  }),
  labels: Schema.Record(Schema.String, PublicActionLabelsSchema).annotate({
    description:
      'Holds various labels associated with the action, including names and descriptions.',
    jsonSchemaExamples: [null],
  }),
  objectRequestOptions: Schema.optionalKey(PublicObjectRequestOptionsSchema),
  objectTypes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the types of objects associated with the action.',
    jsonSchemaExamples: [null],
  }),
  outputFields: Schema.optionalKey(
    Schema.Array(OutputFieldDefinitionSchema).annotate({
      description:
        'An array of OutputFieldDefinition objects specifying the output fields of the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  published: Schema.Boolean.annotate({
    description: 'Indicates whether the action is published and available for use.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionDefinitionEgg = Schema.Schema.Type<typeof PublicActionDefinitionEggSchema>

export const PublicActionDefinitionPatchSchema = Schema.Struct({
  actionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL endpoint where the action is executed.',
      jsonSchemaExamples: [null],
    }),
  ),
  executionRules: Schema.optionalKey(
    Schema.Array(PublicExecutionTranslationRuleSchema).annotate({
      description:
        'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFieldDependencies: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PublicSingleFieldDependencySchema,
        PublicConditionalSingleFieldDependencySchema,
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputFields: Schema.optionalKey(
    Schema.Array(PublicInputFieldDefinitionSchema).annotate({
      description:
        'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
      jsonSchemaExamples: [null],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, PublicActionLabelsSchema).annotate({
      description: 'Contains labels for the action, including names and descriptions.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectRequestOptions: Schema.optionalKey(PublicObjectRequestOptionsSchema),
  objectTypes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the types of objects associated with the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  outputFields: Schema.optionalKey(
    Schema.Array(OutputFieldDefinitionSchema).annotate({
      description:
        'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
      jsonSchemaExamples: [null],
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the action is published and available for use.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionDefinitionPatch = Schema.Schema.Type<
  typeof PublicActionDefinitionPatchSchema
>

export const PublicActionDefinitionRequiresObjectRequestSchema = Schema.Struct({
  requiresObject: Schema.Boolean.annotate({
    description: 'Indicates whether a custom action definition requires an associated object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionDefinitionRequiresObjectRequest = Schema.Schema.Type<
  typeof PublicActionDefinitionRequiresObjectRequestSchema
>

export const PublicActionDefinitionRequiresObjectResponseSchema = Schema.Struct({
  requiresObject: Schema.Boolean.annotate({
    description: 'Indicates whether a custom action definition requires an object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicActionDefinitionRequiresObjectResponse = Schema.Schema.Type<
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicActionDefinitionForwardPagingSchema),
})

export const postAutomationActions202609AppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicActionDefinitionEggSchema),
  response: Schema.toStandardSchemaV1(PublicActionDefinitionSchema),
})

export const getAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicActionDefinitionSchema),
})

export const deleteAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicActionDefinitionPatchSchema),
  response: Schema.toStandardSchemaV1(PublicActionDefinitionSchema),
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
  ),
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicActionFunctionSchema),
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema),
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicActionFunctionSchema),
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema),
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        functionType: Schema.Literals([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ]).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectResponseSchema),
})

export const postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectRequestSchema),
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicActionRevisionForwardPagingSchema),
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      revisionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicActionRevisionSchema),
})

export const postAutomationActionsCallbacks202609CompleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputCallbackCompletionBatchRequestSchema),
})

export const postAutomationActionsCallbacks202609CallbackIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ callbackId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(CallbackCompletionRequestSchema),
})
