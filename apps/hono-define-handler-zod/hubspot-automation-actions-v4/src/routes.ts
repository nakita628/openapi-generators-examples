import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IntegerFieldSchemaSchema = z
  .object({
    maximum: z
      .int32()
      .meta({ description: 'The maximum value allowed for the integer field.', examples: [null] })
      .exactOptional(),
    minimum: z
      .int32()
      .meta({ description: 'The minimum value allowed for the integer field.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('INTEGER')
      .default('INTEGER')
      .meta({ description: 'The type of the field, which is set to INTEGER.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type IntegerFieldSchema = z.infer<typeof IntegerFieldSchemaSchema>

export const LongFieldSchemaSchema = z
  .object({
    maximum: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum value allowed for the long field.', examples: [null] })
      .exactOptional(),
    minimum: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The minimum value allowed for the long field.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('LONG')
      .default('LONG')
      .meta({ description: 'The type of the field, which is LONG by default.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type LongFieldSchema = z.infer<typeof LongFieldSchemaSchema>

export const DoubleFieldSchemaSchema = z
  .object({
    maximum: z
      .number()
      .meta({ description: 'The maximum allowable value for the double field.', examples: [null] })
      .exactOptional(),
    minimum: z
      .number()
      .meta({ description: 'The minimum allowable value for the double field.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('DOUBLE')
      .default('DOUBLE')
      .meta({ description: 'Indicates the field type as DOUBLE.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type DoubleFieldSchema = z.infer<typeof DoubleFieldSchemaSchema>

export const StringFieldSchemaSchema = z
  .object({
    allowedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ examples: [null] })
      .exactOptional(),
    format: z
      .enum([
        'DATE',
        'DATE_TIME',
        'MONTH_AND_DAY',
        'OBJECT_COORDINATE',
        'OBJECT_PROPERTY',
        'OBJECT_TYPE',
        'TIME',
        'URI',
      ])
      .meta({
        description:
          'Specifies the format of the string, with accepted values: DATE, DATE_TIME, OBJECT_COORDINATE, TIME, URI.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('STRING')
      .default('STRING')
      .meta({
        description: 'Indicates that the type is a string, with the default value being STRING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type StringFieldSchema = z.infer<typeof StringFieldSchemaSchema>

export const BooleanFieldSchemaSchema = z
  .object({
    type: z
      .literal('BOOLEAN')
      .default('BOOLEAN')
      .meta({
        description:
          'Specifies the field type as BOOLEAN, indicating that the field can hold a true or false value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BooleanFieldSchema = z.infer<typeof BooleanFieldSchemaSchema>

export const ObjectFieldSchemaSchema = z
  .object({
    properties: z
      .object({})
      .meta({ description: 'Contains the properties of the object.', examples: [null] }),
    type: z
      .literal('OBJECT')
      .default('OBJECT')
      .meta({
        description: "Specifies the type of the field, which is 'OBJECT' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectFieldSchema = z.infer<typeof ObjectFieldSchemaSchema>

export const UnknownFieldSchemaSchema = z
  .object({
    type: z
      .literal('UNKNOWN')
      .default('UNKNOWN')
      .meta({
        description:
          "A string that indicates the type of the field. In this schema, it is always set to 'UNKNOWN'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UnknownFieldSchema = z.infer<typeof UnknownFieldSchemaSchema>

type ArrayFieldSchemaType = {
  items:
    | z.infer<typeof IntegerFieldSchemaSchema>
    | z.infer<typeof LongFieldSchemaSchema>
    | z.infer<typeof DoubleFieldSchemaSchema>
    | z.infer<typeof StringFieldSchemaSchema>
    | z.infer<typeof BooleanFieldSchemaSchema>
    | ArrayFieldSchemaType
    | z.infer<typeof ObjectFieldSchemaSchema>
    | z.infer<typeof UnknownFieldSchemaSchema>
  type: 'ARRAY'
}

export const ArrayFieldSchemaSchema: z.ZodType<ArrayFieldSchemaType> = z
  .object({
    items: z
      .xor([
        IntegerFieldSchemaSchema,
        LongFieldSchemaSchema,
        DoubleFieldSchemaSchema,
        StringFieldSchemaSchema,
        BooleanFieldSchemaSchema,
        z.lazy(() => ArrayFieldSchemaSchema),
        ObjectFieldSchemaSchema,
        UnknownFieldSchemaSchema,
      ])
      .meta({
        description:
          'Defines the type of elements contained within the array, which can be an integer, long, double, string, boolean, another array, or an object.',
        examples: [null],
      }),
    type: z
      .literal('ARRAY')
      .default('ARRAY')
      .meta({ description: "Specifies that the field is of type 'ARRAY'.", examples: [null] }),
  })
  .meta({ examples: [null] })

export type ArrayFieldSchema = z.infer<typeof ArrayFieldSchemaSchema>

export const CallbackCompletionBatchRequestSchema = z
  .object({
    callbackId: z
      .string()
      .meta({ description: 'The unique identifier for the callback.', examples: [null] }),
    failureReasonType: z
      .string()
      .meta({
        description: 'Specifies the type of failure reason for the callback completion.',
        examples: [null],
      })
      .exactOptional(),
    outputFields: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Holds the output fields for the callback completion.',
        examples: [null],
      }),
    typedOutputs: z
      .object({})
      .meta({
        description: 'Contains the typed outputs for the callback completion.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CallbackCompletionBatchRequest = z.infer<typeof CallbackCompletionBatchRequestSchema>

export const BatchInputCallbackCompletionBatchRequestSchema = z
  .object({
    inputs: z
      .array(CallbackCompletionBatchRequestSchema)
      .meta({
        description:
          'An array of CallbackCompletionBatchRequest objects, each representing a single callback completion request. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputCallbackCompletionBatchRequest = z.infer<
  typeof BatchInputCallbackCompletionBatchRequestSchema
>

export const CallbackCompletionRequestSchema = z
  .object({
    failureReasonType: z
      .string()
      .meta({
        description: 'Indicates the reason for the failure of a callback completion.',
        examples: [null],
      })
      .exactOptional(),
    outputFields: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
        examples: [null],
      }),
    typedOutputs: z
      .object({})
      .meta({
        description: 'Holds the typed outputs related to the callback, structured as an object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CallbackCompletionRequest = z.infer<typeof CallbackCompletionRequestSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token that indicates the position after the last item on the current page. This token is used to fetch the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const PublicExecutionTranslationRuleSchema = z
  .object({
    conditions: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description: 'Defines the conditions that must be met for the execution rule to apply.',
        examples: [null],
      }),
    labelName: z
      .string()
      .meta({
        description: 'Specifies the name of the label associated with the execution rule.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicExecutionTranslationRule = z.infer<typeof PublicExecutionTranslationRuleSchema>

export const PublicActionFunctionIdentifierSchema = z
  .object({
    functionType: z
      .enum([
        'POST_ACTION_EXECUTION',
        'POST_FETCH_OPTIONS',
        'PRE_ACTION_EXECUTION',
        'PRE_FETCH_OPTIONS',
      ])
      .meta({
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the function.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicActionFunctionIdentifier = z.infer<typeof PublicActionFunctionIdentifierSchema>

export const PublicSingleFieldDependencySchema = z
  .object({
    controllingFieldName: z
      .string()
      .meta({
        description: 'The name of the field that controls the dependency.',
        examples: [null],
      }),
    dependencyType: z
      .literal('SINGLE_FIELD')
      .default('SINGLE_FIELD')
      .meta({
        description: "The type of dependency, with the default value being 'SINGLE_FIELD'.",
        examples: [null],
      }),
    dependentFieldNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the names of fields that are dependent on the controlling field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSingleFieldDependency = z.infer<typeof PublicSingleFieldDependencySchema>

export const PublicConditionalSingleFieldDependencySchema = z
  .object({
    controllingFieldName: z
      .string()
      .meta({
        description: 'The name of the field that determines the dependency.',
        examples: [null],
      }),
    controllingFieldValue: z
      .string()
      .meta({
        description: 'The value of the controlling field that triggers the dependency.',
        examples: [null],
      }),
    dependencyType: z
      .literal('CONDITIONAL_SINGLE_FIELD')
      .default('CONDITIONAL_SINGLE_FIELD')
      .meta({
        description:
          'The type of dependency, with the default value being CONDITIONAL_SINGLE_FIELD.',
        examples: [null],
      }),
    dependentFieldNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the names of fields that are dependent on the controlling field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicConditionalSingleFieldDependency = z.infer<
  typeof PublicConditionalSingleFieldDependencySchema
>

export const PublicOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the option.', examples: [null] })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description: 'The position of the option relative to others in the list.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'A user-friendly label that identifies the option.', examples: [null] }),
    value: z.string().meta({ description: 'The actual value of the option.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicOption = z.infer<typeof PublicOptionSchema>

export const PublicFieldTypeDefinitionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "A detailed explanation of the field's purpose.", examples: [null] })
      .exactOptional(),
    fieldType: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of field, with accepted values including booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, and textarea.',
        examples: [null],
      })
      .exactOptional(),
    helpText: z
      .string()
      .meta({
        description: 'Additional information or guidance about the field.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'A user-friendly name for the field.', examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The internal name used to identify the field.', examples: [null] }),
    options: z
      .array(PublicOptionSchema)
      .meta({
        description:
          'An array of options available for the field, each defined by the PublicOption schema.',
        examples: [null],
      }),
    optionsUrl: z
      .string()
      .meta({ description: 'A URL that provides options for the field.', examples: [null] })
      .exactOptional(),
    referencedObjectType: z
      .literal('OWNER')
      .meta({
        description:
          'The type of object that the field references, with accepted values including OWNER.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum([
        'bool',
        'date',
        'datetime',
        'enumeration',
        'json',
        'number',
        'object_coordinates',
        'phone_number',
        'string',
      ])
      .meta({
        description:
          'The data type of the field, with accepted values including bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, and string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicFieldTypeDefinition = z.infer<typeof PublicFieldTypeDefinitionSchema>

export const PublicInputFieldDefinitionSchema = z
  .object({
    isRequired: z
      .boolean()
      .meta({ description: 'Indicates whether the input field is mandatory.', examples: [null] }),
    supportedValueTypes: z
      .array(z.enum(['STATIC_VALUE', 'OBJECT_PROPERTY']).meta({ examples: [null] }))
      .meta({
        description:
          "An array indicating the types of values that the input field can support. Valid values include 'STATIC_VALUE' and 'OBJECT_PROPERTY'.",
        examples: [null],
      })
      .exactOptional(),
    typeDefinition: PublicFieldTypeDefinitionSchema,
  })
  .meta({ examples: [null] })

export type PublicInputFieldDefinition = z.infer<typeof PublicInputFieldDefinitionSchema>

export const PublicActionLabelsSchema = z
  .object({
    actionCardContent: z
      .string()
      .meta({ description: 'Content displayed on the action card.', examples: [null] })
      .exactOptional(),
    actionDescription: z
      .string()
      .meta({ description: 'A description of what the action does.', examples: [null] })
      .exactOptional(),
    actionName: z.string().meta({ description: 'The name of the action.', examples: [null] }),
    appDisplayName: z
      .string()
      .meta({
        description: 'The display name of the application associated with the action.',
        examples: [null],
      })
      .exactOptional(),
    executionRules: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Rules that govern the execution of the action.', examples: [null] })
      .exactOptional(),
    inputFieldDescriptions: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Descriptions for each input field.', examples: [null] })
      .exactOptional(),
    inputFieldLabels: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Labels for the input fields.', examples: [null] })
      .exactOptional(),
    inputFieldOptionLabels: z
      .record(
        z.string(),
        z.record(z.string(), z.string().meta({ examples: [null] })).meta({ examples: [null] }),
      )
      .meta({ description: 'Labels for the options available in input fields.', examples: [null] })
      .exactOptional(),
    outputFieldLabels: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Labels for the output fields.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicActionLabels = z.infer<typeof PublicActionLabelsSchema>

export const PublicObjectRequestOptionsSchema = z
  .object({
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the names of the properties to be requested. Each string in the array specifies a property of the object that should be included in the response.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicObjectRequestOptions = z.infer<typeof PublicObjectRequestOptionsSchema>

export const OptionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing additional details about the option.',
        examples: [null],
      }),
    displayOrder: z
      .int32()
      .meta({
        description:
          'An integer indicating the order in which the option should be displayed relative to other options.',
        examples: [null],
      }),
    doubleData: z
      .number()
      .meta({ description: 'A numerical value associated with the option.', examples: [null] }),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is hidden from the user interface.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: 'The display name of the option, shown to users. It is a string.',
        examples: [null],
      }),
    readOnly: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is read-only and cannot be modified.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'The internal value of the option, used in data processing. It is a string.',
        examples: [null],
      }),
  })
  .meta({ description: 'A HubSpot property option', examples: [null] })

export type Option = z.infer<typeof OptionSchema>

export const FieldTypeDefinitionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: "A detailed explanation of the field's purpose and usage.",
        examples: [null],
      })
      .exactOptional(),
    externalOptions: z
      .boolean()
      .meta({
        description: "Indicates whether the field's options are sourced externally.",
        examples: [null],
      }),
    externalOptionsReferenceType: z
      .string()
      .meta({
        description: 'Specifies the type of external reference for options.',
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .enum([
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
      ])
      .meta({
        description:
          "Describes the field's type in the UI, with accepted values like booleancheckbox, calculation_equation, checkbox, date, file, html, number, phonenumber, radio, select, text, textarea, unknown.",
        examples: [null],
      })
      .exactOptional(),
    helpText: z
      .string()
      .meta({
        description: 'Additional information or guidance about the field.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'The user-friendly label for the field.', examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The unique identifier for the field.', examples: [null] }),
    options: z
      .array(OptionSchema)
      .meta({
        description:
          'An array of options available for the field, each represented by an Option object.',
        examples: [null],
      }),
    optionsUrl: z
      .string()
      .meta({ description: 'A URL that provides options for the field.', examples: [null] })
      .exactOptional(),
    referencedObjectType: z
      .enum([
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
      ])
      .meta({
        description:
          'Indicates the type of object that the field references, with accepted values like OWNER.',
        examples: [null],
      })
      .exactOptional(),
    schema: z
      .xor([
        IntegerFieldSchemaSchema,
        LongFieldSchemaSchema,
        DoubleFieldSchemaSchema,
        StringFieldSchemaSchema,
        BooleanFieldSchemaSchema,
        ArrayFieldSchemaSchema,
        ObjectFieldSchemaSchema,
        UnknownFieldSchemaSchema,
      ])
      .meta({
        description: 'Defines the structure and constraints of the field.',
        examples: [null],
      }),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies the data type of the field, with accepted values like bool, date, datetime, enumeration, json, number, object_coordinates, phone_number, string.',
        examples: [null],
      }),
    useChirp: z
      .boolean()
      .meta({
        description: 'Specifies whether the field uses the Chirp feature.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FieldTypeDefinition = z.infer<typeof FieldTypeDefinitionSchema>

export const OutputFieldDefinitionSchema = z
  .object({ typeDefinition: FieldTypeDefinitionSchema })
  .meta({ examples: [null] })

export type OutputFieldDefinition = z.infer<typeof OutputFieldDefinitionSchema>

export const PublicActionDefinitionSchema = z
  .object({
    actionUrl: z
      .string()
      .meta({
        description: 'The URL endpoint where the action is executed. It is a string.',
        examples: [null],
      }),
    archivedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds representing when the action was archived. It is an integer.',
        examples: [null],
      })
      .exactOptional(),
    executionRules: z
      .array(PublicExecutionTranslationRuleSchema)
      .meta({
        description:
          'An array of execution translation rules for the action, where each item is a PublicExecutionTranslationRule.',
        examples: [null],
      })
      .exactOptional(),
    functions: z
      .array(PublicActionFunctionIdentifierSchema)
      .meta({
        description:
          'An array of function identifiers associated with the action, where each item is a PublicActionFunctionIdentifier.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the action definition. It is a string.',
        examples: [null],
      }),
    inputFieldDependencies: z
      .array(
        z
          .xor([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of dependencies between input fields, where each item can be a PublicSingleFieldDependency or PublicConditionalSingleFieldDependency.',
        examples: [null],
      })
      .exactOptional(),
    inputFields: z
      .array(PublicInputFieldDefinitionSchema)
      .meta({
        description:
          'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
        examples: [null],
      }),
    labels: z
      .record(z.string(), PublicActionLabelsSchema)
      .meta({
        description:
          'An object containing labels for the action, with each property being a PublicActionLabels object.',
        examples: [null],
      }),
    objectRequestOptions: PublicObjectRequestOptionsSchema.exactOptional(),
    objectTypes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the types of objects associated with the action.',
        examples: [null],
      }),
    outputFields: z
      .array(OutputFieldDefinitionSchema)
      .meta({
        description:
          'An array of output field definitions produced by the action. Each item is an OutputFieldDefinition object.',
        examples: [null],
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the action is published and available for use.',
        examples: [null],
      }),
    revisionId: z
      .string()
      .meta({
        description:
          'The unique identifier for the current revision of the action definition. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicActionDefinition = z.infer<typeof PublicActionDefinitionSchema>

export const CollectionResponsePublicActionDefinitionForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicActionDefinitionSchema)
      .meta({
        description:
          'An array of public action definitions, each represented by a PublicActionDefinition object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicActionDefinitionForwardPaging = z.infer<
  typeof CollectionResponsePublicActionDefinitionForwardPagingSchema
>

export const CollectionResponsePublicActionFunctionIdentifierNoPagingSchema = z
  .object({
    results: z
      .array(PublicActionFunctionIdentifierSchema)
      .meta({
        description:
          'An array of PublicActionFunctionIdentifier objects, each representing a specific function associated with an automation action definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicActionFunctionIdentifierNoPaging = z.infer<
  typeof CollectionResponsePublicActionFunctionIdentifierNoPagingSchema
>

export const PublicActionRevisionSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the action revision was created.',
        examples: [null],
      }),
    definition: PublicActionDefinitionSchema,
    id: z
      .string()
      .meta({ description: 'The unique identifier for the action revision.', examples: [null] }),
    revisionId: z
      .string()
      .meta({
        description: 'The unique identifier for the specific revision of the action.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicActionRevision = z.infer<typeof PublicActionRevisionSchema>

export const CollectionResponsePublicActionRevisionForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicActionRevisionSchema)
      .meta({
        description:
          'An array of PublicActionRevision objects, each representing a specific revision of a public action definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicActionRevisionForwardPaging = z.infer<
  typeof CollectionResponsePublicActionRevisionForwardPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicActionFunctionSchema = z
  .object({
    functionSource: z
      .string()
      .meta({
        description: "The source code or script that defines the function's behavior.",
        examples: [null],
      }),
    functionType: z
      .enum([
        'POST_ACTION_EXECUTION',
        'POST_FETCH_OPTIONS',
        'PRE_ACTION_EXECUTION',
        'PRE_FETCH_OPTIONS',
      ])
      .meta({
        description:
          'The type of function, with accepted values: POST_ACTION_EXECUTION, POST_FETCH_OPTIONS, PRE_ACTION_EXECUTION, PRE_FETCH_OPTIONS.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the action function.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicActionFunction = z.infer<typeof PublicActionFunctionSchema>

export const PublicActionDefinitionEggSchema = z
  .object({
    actionUrl: z
      .string()
      .meta({ description: 'The URL endpoint where the action is executed.', examples: [null] }),
    archivedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp indicating when the action was archived.',
        examples: [null],
      })
      .exactOptional(),
    executionRules: z
      .array(PublicExecutionTranslationRuleSchema)
      .meta({
        description:
          'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
        examples: [null],
      })
      .exactOptional(),
    functions: z
      .array(PublicActionFunctionSchema)
      .meta({
        description:
          'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
        examples: [null],
      }),
    inputFieldDependencies: z
      .array(
        z
          .xor([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
        examples: [null],
      })
      .exactOptional(),
    inputFields: z
      .array(PublicInputFieldDefinitionSchema)
      .meta({
        description:
          'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
        examples: [null],
      }),
    labels: z
      .record(z.string(), PublicActionLabelsSchema)
      .meta({
        description:
          'Holds various labels associated with the action, including names and descriptions.',
        examples: [null],
      }),
    objectRequestOptions: PublicObjectRequestOptionsSchema.exactOptional(),
    objectTypes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the types of objects associated with the action.',
        examples: [null],
      }),
    outputFields: z
      .array(OutputFieldDefinitionSchema)
      .meta({
        description:
          'An array of OutputFieldDefinition objects specifying the output fields of the action.',
        examples: [null],
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'Indicates whether the action is published and available for use.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicActionDefinitionEgg = z.infer<typeof PublicActionDefinitionEggSchema>

export const PublicActionDefinitionPatchSchema = z
  .object({
    actionUrl: z
      .string()
      .meta({ description: 'The URL endpoint where the action is executed.', examples: [null] })
      .exactOptional(),
    executionRules: z
      .array(PublicExecutionTranslationRuleSchema)
      .meta({
        description:
          'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
        examples: [null],
      })
      .exactOptional(),
    inputFieldDependencies: z
      .array(
        z
          .xor([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
        examples: [null],
      })
      .exactOptional(),
    inputFields: z
      .array(PublicInputFieldDefinitionSchema)
      .meta({
        description:
          'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
        examples: [null],
      })
      .exactOptional(),
    labels: z
      .record(z.string(), PublicActionLabelsSchema)
      .meta({
        description: 'Contains labels for the action, including names and descriptions.',
        examples: [null],
      })
      .exactOptional(),
    objectRequestOptions: PublicObjectRequestOptionsSchema.exactOptional(),
    objectTypes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the types of objects associated with the action.',
        examples: [null],
      })
      .exactOptional(),
    outputFields: z
      .array(OutputFieldDefinitionSchema)
      .meta({
        description:
          'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
        examples: [null],
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'Indicates whether the action is published and available for use.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicActionDefinitionPatch = z.infer<typeof PublicActionDefinitionPatchSchema>

export const PublicActionDefinitionRequiresObjectRequestSchema = z
  .object({
    requiresObject: z
      .boolean()
      .meta({
        description: 'Indicates whether a custom action definition requires an associated object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicActionDefinitionRequiresObjectRequest = z.infer<
  typeof PublicActionDefinitionRequiresObjectRequestSchema
>

export const PublicActionDefinitionRequiresObjectResponseSchema = z
  .object({
    requiresObject: z
      .boolean()
      .meta({
        description: 'Indicates whether a custom action definition requires an object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicActionDefinitionRequiresObjectResponse = z.infer<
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
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicActionDefinitionForwardPagingSchema,
})

export const postAutomationActions202609AppIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: PublicActionDefinitionEggSchema,
  response: PublicActionDefinitionSchema,
})

export const getAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicActionDefinitionSchema,
})

export const deleteAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
})

export const patchAutomationActions202609AppIdDefinitionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  json: PublicActionDefinitionPatchSchema,
  response: PublicActionDefinitionSchema,
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  response: CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
})

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
    response: PublicActionFunctionSchema,
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
    response: PublicActionFunctionIdentifierSchema,
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
    response: PublicActionFunctionSchema,
  })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
    response: PublicActionFunctionIdentifierSchema,
  })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  })

export const getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  response: PublicActionDefinitionRequiresObjectResponseSchema,
})

export const postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  json: PublicActionDefinitionRequiresObjectRequestSchema,
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicActionRevisionForwardPagingSchema,
})

export const getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    definitionId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: PublicActionRevisionSchema,
})

export const postAutomationActionsCallbacks202609CompleteHandler = defineHandler({
  json: BatchInputCallbackCompletionBatchRequestSchema,
})

export const postAutomationActionsCallbacks202609CallbackIdCompleteHandler = defineHandler({
  param: z.object({ callbackId: z.string().meta({ examples: [null] }) }),
  json: CallbackCompletionRequestSchema,
})
