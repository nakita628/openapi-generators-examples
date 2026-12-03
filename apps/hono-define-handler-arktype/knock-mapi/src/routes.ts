import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const InAppFeedChannelSettingsSchema = type({
  'link_tracking?': type('boolean').describe(
    'Whether to track link clicks on in-app feed notifications.',
  ),
}).describe(
  'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
)

export type InAppFeedChannelSettings = typeof InAppFeedChannelSettingsSchema.infer

export const TranslationSchema = type({
  content: type('string').describe(
    'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
  ),
  format: type("'json' | 'po'").describe(
    'Indicates whether content is a JSON encoded object string or a string in the PO format.',
  ),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the translation was created.'),
  locale_code: type('string').describe('The locale code for the translation object.'),
  namespace: type('string').describe(
    'An optional namespace for the translation to help categorize your translations.',
  ),
  'tenant?': type('string').describe(
    'An optional tenant identifier to scope the translation to a specific tenant.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the translation was last updated.'),
}).describe('A translation object.')

export type Translation = typeof TranslationSchema.infer

export const FeedbackSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the feedback was received.'),
  id: type('string.uuid').describe('The unique identifier of the feedback.'),
}).describe('Feedback received by Knock.')

export type Feedback = typeof FeedbackSchema.infer

export const SourceProvidersResponseSchema = type({
  entries: type(
    type({
      key: type('string').describe('Provider key.'),
      provider: type({
        description: type('string').describe('Provider display description.'),
        name: type('string').describe('Provider display name.'),
      }).describe('Provider display metadata.'),
      version: type('string').describe('Provider version.'),
    }).describe('A source provider summary.'),
  )
    .array()
    .describe('Source providers.'),
}).describe('Source providers available for creating sources.')

export type SourceProvidersResponse = typeof SourceProvidersResponseSchema.infer

export const SmsChannelSettingsSchema = type({
  'link_tracking?': type('boolean').describe('Whether to track link clicks on SMS notifications.'),
}).describe('SMS channel settings. Only used as configuration as part of a workflow channel step.')

export type SmsChannelSettings = typeof SmsChannelSettingsSchema.infer

export const AssetSchema = type({
  asset_type: type('string').describe('The type of asset.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when this asset was created.'),
  'filename?': type('string | null').describe('The human-readable filename for this asset.'),
  id: type('string.uuid').describe('The unique ID for this asset.'),
  mime_type: type('string').describe('The MIME type for this asset.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when this asset was last updated.'),
  url: type('string').describe('The public URL for this asset.'),
}).describe('An uploaded asset file for an account.')

export type Asset = typeof AssetSchema.infer

export const PageInfoSchema = type({
  'after?': type('string | null').describe(
    'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
  ),
  'before?': type('string | null').describe(
    'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
  ),
  page_size: type('number.integer').describe('The number of entries to fetch per-page.'),
}).describe('The information about a paginated result.')

export type PageInfo = typeof PageInfoSchema.infer

export const PaginatedAssetResponseSchema = type({
  entries: type(AssetSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Asset. Contains a list of entries and page information.')

export type PaginatedAssetResponse = typeof PaginatedAssetResponseSchema.infer

export const ConditionSchema = type({
  'argument?': type('string | null').describe(
    'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
  ),
  operator: type
    .enumerated(
      'equal_to',
      'not_equal_to',
      'greater_than',
      'less_than',
      'greater_than_or_equal_to',
      'less_than_or_equal_to',
      'contains',
      'not_contains',
      'contains_all',
      'not_contains_all',
      'is_timestamp_before',
      'is_timestamp_on_or_after',
      'is_timestamp_between',
      'is_between',
      'empty',
      'not_empty',
      'exists',
      'not_exists',
      'is_timestamp',
      'is_timestamp_before_now',
      'is_timestamp_on_or_after_now',
      'is_audience_member',
      'is_not_audience_member',
    )
    .describe('The operator to use in the evaluation of the condition.'),
  variable: type('string').describe(
    'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
  ),
}).describe('A condition to be evaluated.')

export type Condition = typeof ConditionSchema.infer

export const ConditionGroupAllMatchSchema = type({
  'all?': type(ConditionSchema).array().describe('A list of conditions.'),
}).describe('A group of conditions that must all be met.')

export type ConditionGroupAllMatch = typeof ConditionGroupAllMatchSchema.infer

export const ConditionGroupAnyMatchSchema = type({
  'any?': type(type(ConditionSchema).or(ConditionGroupAllMatchSchema))
    .array()
    .describe('An array of conditions or nested condition groups to evaluate.'),
}).describe('A group of conditions that any must be met. Can contain nested alls.')

export type ConditionGroupAnyMatch = typeof ConditionGroupAnyMatchSchema.infer

export const ConditionGroupSchema = type(ConditionGroupAllMatchSchema)
  .or(ConditionGroupAnyMatchSchema)
  .describe('A group of conditions to be evaluated.')

export type ConditionGroup = typeof ConditionGroupSchema.infer

export const ReusableRequestSettingsSchema = type({
  'body?': type('string | null').describe(
    'The body of the request. Only used for POST or PUT requests.',
  ),
  'data_input_schema?': type('unknown | null').describe(
    'A JSON schema for inputs the request accepts.',
  ),
  'data_input_values_str?': type('string | null').describe(
    'A JSON string of input values for the request.',
  ),
  'headers?': type(
    type('string').describe(
      'A template string that should resolve to a JSON object representing the headers.',
    ),
  )
    .or(
      type(
        type({
          key: type('string').describe('The key of the header.'),
          value: type('string').describe('The value of the header.'),
        }),
      )
        .array()
        .describe(
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        ),
    )
    .describe('The headers of the request. Can be a template string or a list of key-value pairs.'),
  method: type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method of the request.',
  ),
  'query_params?': type(
    type('string').describe(
      'A template string that should resolve to a JSON object representing the query params.',
    ),
  )
    .or(
      type(
        type({
          key: type('string').describe('The key of the query param.'),
          value: type('string').describe('The value of the query param.'),
        }),
      )
        .array()
        .describe(
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        ),
    )
    .describe(
      'The query params of the request. Can be a template string or a list of key-value pairs.',
    ),
  'response_path?': type('string | null').describe(
    'A JSON path into the response that is merged into the workflow data.',
  ),
  'signing_key?': type('string | null').describe('The signing key used to sign the request.'),
  'url?': type('string').describe('The URL of the request.'),
}).describe('The HTTP request a reusable request runs.')

export type ReusableRequestSettings = typeof ReusableRequestSettingsSchema.infer

export const ReusableRequestSchema = type({
  'conditions?': type(type(ConditionGroupSchema).or('unknown | null'))
    .or('null')
    .describe('Conditions that must be met before the request runs.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the reusable request was created.'),
  'description?': type('string | null').describe('An internal note about the reusable request.'),
  environment: type('string').describe(
    'The slug of the environment in which the reusable request exists.',
  ),
  key: type('string').describe(
    'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
  ),
  'name?': type('string | null').describe('A name for the reusable request.'),
  settings: ReusableRequestSettingsSchema,
  'sha?': type('string | null').describe('The SHA hash of the reusable request.'),
  type: type("'http_fetch'").describe('The reusable request type. Only http_fetch is supported.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the reusable request was last updated.'),
}).describe('A reusable HTTP request that workflows can link to.')

export type ReusableRequest = typeof ReusableRequestSchema.infer

export const WrappedReusableRequestResponseSchema = type({
  reusable_request: ReusableRequestSchema,
}).describe('Wraps the ReusableRequest response under the `reusable_request` key.')

export type WrappedReusableRequestResponse = typeof WrappedReusableRequestResponseSchema.infer

export const PushTemplateSchema = type({
  settings: type({
    delivery_type: type("'silent' | 'content'").describe(
      'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
    ),
    'payload_overrides?': type('string').describe(
      'A JSON object that overrides the payload sent to the push provider.',
    ),
  }).describe(
    'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
  ),
  text_body: type('string').describe('The body of the push notification.'),
  title: type('string').describe('The title of the push notification.'),
}).describe('A push notification template.')

export type PushTemplate = typeof PushTemplateSchema.infer

export const TranslationCommitResourceMetadataSchema = type({
  locale_code: type('string').describe('The locale code of the translation.'),
  namespace: type('string | null').describe(
    'The namespace of the translation, or null if it has none.',
  ),
  tenant: type('string | null').describe(
    "The tenant the translation is scoped to, or null if it isn't tenant-scoped.",
  ),
}).describe('Details about the translation a commit changed.')

export type TranslationCommitResourceMetadata = typeof TranslationCommitResourceMetadataSchema.infer

export const CommitResourceSchema = type({
  identifier: type('string').describe('The unique identifier for the resource.'),
  'metadata?': type(TranslationCommitResourceMetadataSchema)
    .or('null')
    .describe(
      'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
    ),
  type: type(
    "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
  ).describe('The type of the resource object.'),
}).describe('The resource object associated with the commit.')

export type CommitResource = typeof CommitResourceSchema.infer

export const MessageTypeBooleanFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('boolean').describe('The default value of the boolean field.'),
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the boolean field.'),
  type: type("'boolean'").describe('The type of the field.'),
}).describe('A boolean field used in a message type.')

export type MessageTypeBooleanField = typeof MessageTypeBooleanFieldSchema.infer

export const MessageTypeTextFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('string | null').describe('The default value of the text field.'),
    'description?': 'string | null',
    'max_length?': 'number.integer',
    'min_length?': 'number.integer',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the text field.'),
  type: type("'text'").describe('The type of the field.'),
}).describe('A text field used in a message type.')

export type MessageTypeTextField = typeof MessageTypeTextFieldSchema.infer

export const MessageTypeButtonFieldSchema = type({
  action: MessageTypeTextFieldSchema,
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the button field.'),
  text: MessageTypeTextFieldSchema,
  type: type("'button'").describe('The type of the field.'),
}).describe('A button field used in a message type.')

export type MessageTypeButtonField = typeof MessageTypeButtonFieldSchema.infer

export const MessageTypeColorFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('string | null').describe('The default hex color value.'),
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the color field.'),
  type: type("'color'").describe('The type of the field.'),
}).describe('A hex color field (#RGB or #RRGGBB) used in a message type or partial input schema.')

export type MessageTypeColorField = typeof MessageTypeColorFieldSchema.infer

export const MessageTypeUrlFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('string | null').describe('The default value of the URL field.'),
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the url field.'),
  type: type("'url'").describe('The type of the field.'),
}).describe('A URL field used in a message type.')

export type MessageTypeUrlField = typeof MessageTypeUrlFieldSchema.infer

export const MessageTypeImageFieldSchema = type({
  action: MessageTypeTextFieldSchema,
  alt: MessageTypeTextFieldSchema,
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the image field.'),
  type: type("'image'").describe('The type of the field.'),
  url: MessageTypeUrlFieldSchema,
}).describe('An image field used in a message type.')

export type MessageTypeImageField = typeof MessageTypeImageFieldSchema.infer

export const MessageTypeJsonFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type(type({})).or('null').describe('The default value of the JSON field.'),
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
    'schema?': type(type({}))
      .or('null')
      .describe(
        'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
      ),
  }).describe('Settings for the json field.'),
  type: type("'json'").describe('The type of the field.'),
}).describe('A JSON field used in a message type.')

export type MessageTypeJsonField = typeof MessageTypeJsonFieldSchema.infer

export const MessageTypeListFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('unknown[] | null').describe('The default value of the list field.'),
    'description?': 'string | null',
    'item_schema?': type(type({}))
      .or('null')
      .describe(
        'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
      ),
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the list field.'),
  type: type("'list'").describe('The type of the field.'),
}).describe('A list field used in a message type.')

export type MessageTypeListField = typeof MessageTypeListFieldSchema.infer

export const MessageTypeMarkdownFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('string').describe('The default value of the markdown field.'),
    'description?': 'string | null',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the markdown field.'),
  type: type("'markdown'").describe('The type of the field.'),
}).describe('A markdown field used in a message type.')

export type MessageTypeMarkdownField = typeof MessageTypeMarkdownFieldSchema.infer

export const MessageTypeMultiSelectFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  settings: type({
    'default?': type('string[] | null').describe('The default values for the multi-select field.'),
    'description?': 'string | null',
    'options?': type(
      type({
        'label?': type('string').describe('The display label for the option.'),
        value: type('string').describe('The value for the option.'),
      }),
    )
      .array()
      .describe('The available options for the multi-select field.'),
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the multi_select field.'),
  type: type("'multi_select'").describe('The type of the field.'),
}).describe('A multi-select field used in a message type.')

export type MessageTypeMultiSelectField = typeof MessageTypeMultiSelectFieldSchema.infer

export const MessageTypeNumberFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('number | null').describe('The default numeric value.'),
    'description?': 'string | null',
    'max?': type('number | null').describe('Optional inclusive maximum allowed value.'),
    'min?': type('number | null').describe('Optional inclusive minimum allowed value.'),
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
    'unit_label?': type('string | null').describe(
      'Optional short label shown after the input (e.g. px, kg).',
    ),
  }).describe('Settings for the number field.'),
  type: type("'number'").describe('The type of the field.'),
}).describe(
  'A numeric field used in a message type or partial input schema, with optional min/max bounds and a unit label for display.',
)

export type MessageTypeNumberField = typeof MessageTypeNumberFieldSchema.infer

export const MessageTypeSelectFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  settings: type({
    'default?': type('string | null').describe('The default value for the select field.'),
    'description?': 'string | null',
    'options?': type(
      type({
        'label?': type('string').describe('The display label for the option.'),
        value: type('string').describe('The value for the option.'),
      }),
    )
      .array()
      .describe('The available options for the select field.'),
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the select field.'),
  type: type("'select'").describe('The type of the field.'),
}).describe('A select field used in a message type.')

export type MessageTypeSelectField = typeof MessageTypeSelectFieldSchema.infer

export const MessageTypeTextareaFieldSchema = type({
  key: type('string').describe('The unique key of the field.'),
  label: type('string | null').describe('The label of the field.'),
  'settings?': type({
    'default?': type('string | null').describe('The default value of the textarea field.'),
    'description?': 'string | null',
    'max_length?': 'number.integer',
    'min_length?': 'number.integer',
    'placeholder?': 'string | null',
    'required?': type('boolean').describe('Whether the field is required.'),
  }).describe('Settings for the textarea field.'),
  type: type("'textarea'").describe('The type of the field.'),
}).describe('A textarea field used in a message type.')

export type MessageTypeTextareaField = typeof MessageTypeTextareaFieldSchema.infer

export const PartialRequestSchema = type({
  content: type('string').describe('The partial content.'),
  'description?': type('string').describe(
    'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
  ),
  'icon_name?': type('string').describe('The name of the icon to be used in the visual editor.'),
  'input_schema?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(MessageTypeBooleanFieldSchema).or(MessageTypeButtonFieldSchema),
                        ).or(MessageTypeColorFieldSchema),
                      ).or(MessageTypeImageFieldSchema),
                    ).or(MessageTypeJsonFieldSchema),
                  ).or(MessageTypeListFieldSchema),
                ).or(MessageTypeMarkdownFieldSchema),
              ).or(MessageTypeMultiSelectFieldSchema),
            ).or(MessageTypeNumberFieldSchema),
          ).or(MessageTypeSelectFieldSchema),
        ).or(MessageTypeTextFieldSchema),
      ).or(MessageTypeTextareaFieldSchema),
    ).or(MessageTypeUrlFieldSchema),
  )
    .array()
    .describe('The field types available for the partial.'),
  name: type('string').describe(
    'A name for the partial. Must be at maximum 255 characters in length.',
  ),
  type: type("'html' | 'text' | 'json' | 'markdown'").describe(
    "The partial type. One of 'html', 'json', 'markdown', 'text'.",
  ),
  'visual_block_enabled?': type('boolean').describe(
    'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
  ),
}).describe('A partial object with attributes to update or create a partial.')

export type PartialRequest = typeof PartialRequestSchema.infer

export const RecipientReferenceSchema = type(type('string').describe('A user ID.'))
  .or(
    type({
      collection: type('string').describe('The collection of the object.'),
      id: type('string').describe('The ID of the object.'),
    }).describe('An object reference.'),
  )
  .describe(
    'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
  )

export type RecipientReference = typeof RecipientReferenceSchema.infer

export const BrandingOverridesSchema = type(
  type({
    'dark_icon_url?': type('string | null').describe('A URL for a dark mode icon override.'),
    'dark_logo_url?': type('string | null').describe('A URL for a dark mode logo override.'),
    'dark_primary_color?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The dark mode primary brand color in hex format.'),
    'dark_primary_color_contrast?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The dark mode contrast color for the primary brand color in hex format.'),
    'icon_url?': type('string | null').describe('A URL for a light mode icon override.'),
    'logo_url?': type('string | null').describe('A URL for a light mode logo override.'),
    'primary_color?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The light mode primary brand color in hex format.'),
    'primary_color_contrast?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The light mode contrast color for the primary brand color in hex format.'),
    'primary_text_color?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The light mode primary text color in hex format.'),
    'secondary_text_color?': type(type('string').and(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))
      .or('null')
      .describe('The light mode secondary text color in hex format.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Overrides to apply against account branding variables in an email layout, including dark mode-specific values.',
  )

export type BrandingOverrides = typeof BrandingOverridesSchema.infer

export const EmailLayoutRequestSchema = type({
  'branding_overrides?': BrandingOverridesSchema,
  'footer_links?': type(
    type({
      text: type('string').describe('The text to display as the link.'),
      url: type('string').describe('The URL to link to.'),
    }),
  )
    .array()
    .describe('A list of one or more items to show in the footer of the email layout.'),
  html_layout: type('string').describe('The complete HTML or MJML content of the email layout.'),
  'is_mjml?': type('boolean | null').describe(
    'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
  ),
  name: type('string').describe('The friendly name of this email layout.'),
  text_layout: type('string').describe('The complete plain text content of the email layout.'),
}).describe('A request to update or create an email layout.')

export type EmailLayoutRequest = typeof EmailLayoutRequestSchema.infer

export const PreviewEmailLayoutRequestSchema = type({
  'actor?': type(RecipientReferenceSchema)
    .or('unknown | null')
    .describe('The actor to reference in the preview.'),
  'data?': type('unknown').describe('The data to pass to the layout for rendering.'),
  email_layout: EmailLayoutRequestSchema,
  recipient: RecipientReferenceSchema,
  'tenant?': type('string | null').describe(
    'The tenant to associate with the preview. Must not contain whitespace.',
  ),
  'workflow?': type(
    type({
      'categories?': type('string[] | null').describe('Workflow categories.'),
      key: type('string').describe('The workflow key.'),
    }),
  )
    .or('null')
    .describe(
      'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
    ),
}).describe(
  'A request to preview an email layout, without requiring a layout to be persisted within Knock.',
)

export type PreviewEmailLayoutRequest = typeof PreviewEmailLayoutRequestSchema.infer

export const AssetUploadRequestSchema = type({
  content_length: type('number.integer >= 1 & number.integer <= 5000000').describe(
    'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
  ),
  'filename?': type('string | null').describe(
    'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
  ),
  mime_type: type('string').describe(
    'The MIME type of the file. One of image/jpeg, image/png, or image/gif.',
  ),
}).describe('A request for a time-limited URL the client uses to upload an asset file.')

export type AssetUploadRequest = typeof AssetUploadRequestSchema.infer

export const ChannelProviderSettingSchema = type({
  default: type('unknown | null').describe(
    "The value the setting takes when a channel doesn't set it, or null when it has no default.",
  ),
  enum: type('string[] | null').describe(
    'The values the setting accepts, or null when it accepts any value.',
  ),
  name: type('string').describe("The setting's key in a channel's provider settings."),
  required: type('boolean').describe('Whether the provider always requires the setting.'),
  secret: type('boolean').describe(
    'Whether the setting is a secret. Secret values are write-only and never returned.',
  ),
  type: type("'string' | 'boolean' | 'integer' | 'number' | 'object' | 'array'").describe(
    "The JSON type of the setting's value.",
  ),
}).describe("A setting a channel provider takes in a channel's environment settings.")

export type ChannelProviderSetting = typeof ChannelProviderSettingSchema.infer

export const ChannelProviderSchema = type({
  channel_type: type(
    "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http'",
  ).describe('The type of channel the provider sends messages through.'),
  id: type('string').describe("The provider's id, used as a channel's `provider`."),
  name: type('string').describe("The provider's display name."),
  settings: type(ChannelProviderSettingSchema)
    .array()
    .describe("The settings the provider takes in a channel's environment settings."),
}).describe('A channel provider, with the settings it takes.')

export type ChannelProvider = typeof ChannelProviderSchema.infer

export const ChannelProvidersResponseSchema = type({
  entries: type(ChannelProviderSchema).array().describe('Channel providers.'),
}).describe('Channel providers available for creating channels.')

export type ChannelProvidersResponse = typeof ChannelProvidersResponseSchema.infer

export const AuditLogSchema = type({
  action: type('string').describe(
    'The action that was performed, such as `workflow.updated` or `seat.removed`.',
  ),
  actor: type(
    type({
      email: type('string').describe('The email address of the user.'),
      id: type('string.uuid').describe('The unique identifier for the user.'),
      'name?': type('string | null').describe('The name of the user.'),
    }),
  )
    .or('null')
    .describe('The Knock user who performed the action.'),
  agent_session_id: type('string.uuid | null').describe(
    'The agent session that performed the action, when the source is an agent.',
  ),
  environment: type('string | null').describe(
    'The slug of the environment or branch where the action happened. Null for account-level actions.',
  ),
  id: type('string.uuid').describe('The unique identifier for the audit log entry.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the action happened.'),
  ip_address: type('string | null').describe(
    'The IP address of the request that performed the action.',
  ),
  location: type(
    type({
      'city?': type('string | null').describe('The city.'),
      'country_code?': type('string | null').describe('The country code.'),
      'region_code?': type('string | null').describe('The region code.'),
    }),
  )
    .or('null')
    .describe('The location derived from the request IP address.'),
  project_id: type('string.uuid | null').describe(
    'The project the action belongs to. Null for account-level actions.',
  ),
  request_id: type('string | null').describe('The id of the request that performed the action.'),
  request_source: type("'dashboard' | 'mapi' | 'agent' | null").describe(
    'Where the action originated.',
  ),
  resource: type({
    id: type('string').describe(
      'The stored id of the resource. External user and object ids are not UUIDs.',
    ),
    'identifier?': type('string | null').describe(
      'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
    ),
    type: type
      .enumerated(
        'account',
        'account_user',
        'api_key',
        'asset',
        'audience',
        'broadcast',
        'channel',
        'channel_group',
        'email_layout',
        'environment',
        'environment_defaults',
        'event_action_mapping',
        'external_audience',
        'goal',
        'guide',
        'guide_group',
        'invite',
        'member',
        'message_type',
        'object',
        'partial',
        'permission_group',
        'preference_category',
        'preference_center',
        'preference_center_domain',
        'reusable_request',
        'service_token',
        'signing_key',
        'source',
        'subscription',
        'tag',
        'translation',
        'user',
        'variable',
        'view',
        'webhook',
        'workflow',
        'unknown',
      )
      .describe('The type of the resource.'),
  }).describe(
    'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
  ),
}).describe(
  'An account audit log entry. Commit rows are returned by the commits endpoint. The entry does not include the stored change diff.',
)

export type AuditLog = typeof AuditLogSchema.infer

export const RequestTemplateHeadersSchema = type(
  type('string').describe(
    'A template string that should resolve to a JSON object representing the headers.',
  ),
)
  .or(
    type(
      type({
        key: type('string').describe('The key of the header.'),
        value: type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
      ),
  )
  .describe('The headers of the request. Can be a template string or a list of key-value pairs.')

export type RequestTemplateHeaders = typeof RequestTemplateHeadersSchema.infer

export const SendWindowSchema = type({
  day: type(
    "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
  ).describe('The day of the week.'),
  'from?': type('string | null').describe('The start time of the send window.'),
  type: type("'send' | 'do_not_send'").describe('The type of send window.'),
  'until?': type('string | null').describe('The end time of the send window.'),
}).describe('A send window time for a notification. Describes a single day.')

export type SendWindow = typeof SendWindowSchema.infer

export const WebhookTemplateSchema = type({
  'body?': type('string | null').describe(
    'The body of the request. Only used for POST or PUT requests.',
  ),
  'headers?': type(
    type({
      key: type('string').describe('The key of the header.'),
      value: type('string').describe('The value of the header.'),
    }),
  )
    .array()
    .describe(
      'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
    ),
  method: type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method of the webhook.',
  ),
  'query_params?': type(
    type({
      key: type('string').describe('The key of the query param.'),
      value: type('string').describe('The value of the query param.'),
    }),
  )
    .array()
    .describe(
      'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
    ),
  url: type('string').describe('The URL of the webhook.'),
}).describe(
  'A webhook template. By default, a webhook step will use the request settings you configured in your webhook channel. You can override this as you see fit on a per-step basis.',
)

export type WebhookTemplate = typeof WebhookTemplateSchema.infer

export const WorkflowWebhookStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_type?': type("'http'").describe(
    'The type of the channel step. Always `http` for webhook steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: WebhookTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'A webhook step within a workflow to send an HTTP request to a generic channel. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowWebhookStep = typeof WorkflowWebhookStepSchema.infer

export const InAppFeedTemplateSchema = type({
  'action_buttons?': type(
    type({
      action: type('string').describe('The URI for this action.'),
      label: type('string').describe('The label of the action button.'),
    }).describe('A single-action button to be rendered in an in-app feed cell.'),
  )
    .array()
    .describe('The action buttons of the in-app feed message.'),
  'action_url?': type('string | null').describe(
    'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
  ),
  markdown_body: type('string').describe('The markdown body of the in-app feed.'),
}).describe('An in-app feed template.')

export type InAppFeedTemplate = typeof InAppFeedTemplateSchema.infer

export const WorkflowInAppFeedStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_overrides?': type(InAppFeedChannelSettingsSchema)
    .or('unknown | null')
    .describe('A map of channel overrides for the channel step.'),
  'channel_type?': type("'in_app_feed'").describe(
    'The type of the channel step. Always `in_app_feed` for in-app feed steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: InAppFeedTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'An in-app feed step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowInAppFeedStep = typeof WorkflowInAppFeedStepSchema.infer

export const WorkflowInAppGuideStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  channel_type: type("'in_app_guide'").describe(
    'The type of the channel step. Always `in_app_guide` for in-app guide steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'guide_key?': type('string | null').describe(
    "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'An in-app guide step within a workflow. References a guide that will be shown to recipients who execute this step. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowInAppGuideStep = typeof WorkflowInAppGuideStepSchema.infer

export const ChatChannelSettingsSchema = type({
  'email_based_user_id_resolution?': type('boolean').describe(
    "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
  ),
  'link_tracking?': type('boolean').describe('Whether to track link clicks on chat notifications.'),
  'link_tracking_uses_short_links?': type('boolean').describe(
    'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
  ),
}).describe('Chat channel settings. Only used as configuration as part of a workflow channel step.')

export type ChatChannelSettings = typeof ChatChannelSettingsSchema.infer

export const ChatTemplateSchema = type({
  'json_body?': type('string | null').describe(
    'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
  ),
  markdown_body: type('string').describe('The markdown body of the chat template.'),
  'summary?': type('string').describe(
    'The summary of the chat template. Used by some chat apps in their push notifications.',
  ),
}).describe('A chat template.')

export type ChatTemplate = typeof ChatTemplateSchema.infer

export const WorkflowChatStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_overrides?': type(ChatChannelSettingsSchema)
    .or('unknown | null')
    .describe('A map of channel overrides for the channel step.'),
  'channel_type?': type("'chat'").describe(
    'The type of the channel step. Always `chat` for chat steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: ChatTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'A chat step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowChatStep = typeof WorkflowChatStepSchema.infer

export const SmsTemplateSchema = type({
  'settings?': type(
    type({
      'payload_overrides?': type('string | null').describe(
        'A JSON object that overrides the payload sent to the SMS provider.',
      ),
      'to_number?': type('string | null').describe(
        'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
      ),
    }).describe(
      'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
    ),
  )
    .or('unknown | null')
    .describe('The settings for the SMS template. Can be omitted.'),
  text_body: type('string').describe('The message of the SMS.'),
}).describe('An SMS template.')

export type SmsTemplate = typeof SmsTemplateSchema.infer

export const WorkflowSmsStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_overrides?': type(SmsChannelSettingsSchema)
    .or('unknown | null')
    .describe('A map of channel overrides for the channel step.'),
  'channel_type?': type("'sms'").describe(
    'The type of the channel step. Always `sms` for SMS steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: SmsTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'A SMS step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowSmsStep = typeof WorkflowSmsStepSchema.infer

export const PushChannelSettingsSchema = type({
  'token_deregistration?': type('boolean').describe(
    'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
  ),
}).describe('Push channel settings. Only used as configuration as part of a workflow channel step.')

export type PushChannelSettings = typeof PushChannelSettingsSchema.infer

export const WorkflowPushStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_overrides?': type(PushChannelSettingsSchema)
    .or('unknown | null')
    .describe('A map of channel overrides for the channel step.'),
  'channel_type?': type("'push'").describe(
    'The type of the channel step. Always `push` for push steps.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: PushTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'A push step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowPushStep = typeof WorkflowPushStepSchema.infer

export const EmailChannelSettingsSchema = type({
  'bcc_address?': type('string | null').describe(
    'The BCC address on email notifications. Supports liquid.',
  ),
  'cc_address?': type('string | null').describe(
    'The CC address on email notifications. Supports liquid.',
  ),
  'from_address?': type('string | null').describe(
    'The email address from which this channel will send. Supports liquid.',
  ),
  'from_name?': type('string | null').describe(
    'The name from which this channel will send. Supports liquid.',
  ),
  'json_overrides?': type('string | null').describe(
    'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
  ),
  'link_tracking?': type('boolean').describe(
    'Whether to track link clicks on email notifications.',
  ),
  'open_tracking?': type('boolean').describe('Whether to track opens on email notifications.'),
  'reply_to_address?': type('string | null').describe(
    'The Reply-to address on email notifications. Supports liquid.',
  ),
  'to_address?': type('string').describe(
    'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
  ),
}).describe(
  'Email channel settings. Only used as configuration as part of a workflow channel step.',
)

export type EmailChannelSettings = typeof EmailChannelSettingsSchema.infer

export const EmailButtonSetBlockButtonSchema = type({
  action: type('string').describe('The action of the button.'),
  label: type('string').describe('The label of the button.'),
  'size_attrs?': type({
    'is_fullwidth?': type('boolean').describe('Whether the button is full width.'),
    'size?': type("'sm' | 'md' | 'lg'").describe('The size of the button.'),
  }).describe('The size attributes of the button.'),
  'style_attrs?': type({
    'background_color?': type('string').describe('The background color of the button.'),
    'border_color?': type('string').describe('The border color of the button.'),
    'border_radius?': type('number.integer').describe('The border radius of the button.'),
    'border_width?': type('number.integer').describe('The border width of the button.'),
    'text_color?': type('string').describe('The text color of the button.'),
  }).describe('The style attributes of the button.'),
  variant: type("'solid' | 'outline'").describe('The variant of the button.'),
}).describe('A button in a button set block.')

export type EmailButtonSetBlockButton = typeof EmailButtonSetBlockButtonSchema.infer

export const EmailButtonSetBlockSchema = type({
  buttons: type(EmailButtonSetBlockButtonSchema)
    .array()
    .describe('A list of buttons in the button set.'),
  'id?': type('string.uuid').describe('The ID of the block.'),
  'layout_attrs?': type({
    column_gap: type('number.integer').describe('The column_gap layout attribute of the block.'),
    horizontal_align: type("'left' | 'center' | 'right'").describe(
      'The horizontal alignment of the block.',
    ),
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  type: type("'button_set'").describe('The type of the block.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('A button set block in an email template.')

export type EmailButtonSetBlock = typeof EmailButtonSetBlockSchema.infer

export const EmailDividerBlockSchema = type({
  'id?': type('string.uuid').describe('The ID of the block.'),
  'layout_attrs?': type({
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  type: type("'divider'").describe('The type of the block.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('A divider block in an email template.')

export type EmailDividerBlock = typeof EmailDividerBlockSchema.infer

export const EmailHtmlBlockSchema = type({
  content: type('string').describe(
    'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  ),
  'id?': type('string.uuid').describe('The ID of the block.'),
  'layout_attrs?': type({
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  type: type("'html'").describe('The type of the block.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('An HTML block in an email template.')

export type EmailHtmlBlock = typeof EmailHtmlBlockSchema.infer

export const EmailImageBlockSchema = type({
  'action?': type('string | null').describe('Optional action URL for the image.'),
  'alt?': type('string | null').describe('Alt text for the image.'),
  'id?': type('string.uuid').describe('The ID of the block.'),
  'layout_attrs?': type({
    horizontal_align: type("'left' | 'center' | 'right'").describe(
      'The horizontal alignment of the block.',
    ),
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  'style_attrs?': type({ 'width?': type('string').describe('The width of the image.') }).describe(
    'The style attributes of the image.',
  ),
  type: type("'image'").describe('The type of the block.'),
  url: type('string.url').describe('The URL of the image to display.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('An image block in an email template.')

export type EmailImageBlock = typeof EmailImageBlockSchema.infer

export const EmailMarkdownBlockSchema = type({
  content: type('string').describe(
    'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  ),
  'id?': type('string.uuid').describe('The ID of the block.'),
  'layout_attrs?': type({
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  type: type("'markdown'").describe('The type of the block.'),
  'variant?': type("'default'").describe('The flavor of markdown to use for the block.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('A markdown block in an email template.')

export type EmailMarkdownBlock = typeof EmailMarkdownBlockSchema.infer

export const EmailPartialBlockSchema = type({
  attrs: type('unknown').describe('The attributes to pass to the partial block.'),
  'id?': type('string.uuid').describe('The ID of the block.'),
  key: type('string').describe('The key of the partial block to invoke.'),
  'layout_attrs?': type({
    padding_bottom: type('number.integer').describe(
      'The padding_bottom layout attribute of the block.',
    ),
    padding_left: type('number.integer').describe(
      'The padding_left layout attribute of the block.',
    ),
    padding_right: type('number.integer').describe(
      'The padding_right layout attribute of the block.',
    ),
    padding_top: type('number.integer').describe('The padding_top layout attribute of the block.'),
  }).describe('The layout attributes of the block.'),
  name: type('string').describe('The name of the partial block.'),
  type: type("'partial'").describe('The type of the block.'),
  'version?': type('number.integer').describe(
    'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
  ),
}).describe('A partial block in an email template, used to render a reusable partial component.')

export type EmailPartialBlock = typeof EmailPartialBlockSchema.infer

export const EmailVisualBlocksSchema = type(
  type(
    type(
      type(
        type(type(EmailButtonSetBlockSchema).or(EmailDividerBlockSchema)).or(EmailHtmlBlockSchema),
      ).or(EmailImageBlockSchema),
    ).or(EmailMarkdownBlockSchema),
  ).or(EmailPartialBlockSchema),
)
  .array()
  .describe('The visual blocks that make up the email template.')

export type EmailVisualBlocks = typeof EmailVisualBlocksSchema.infer

export const EmailTemplateSchema = type({
  'html_body?': type('string | null').describe(
    'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  ),
  'is_mjml?': type('boolean | null').describe(
    'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
  ),
  settings: type({
    'attachment_key?': type('string | null').describe(
      "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
    ),
    'layout_key?': type('string | null').describe(
      'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
    ),
    'pre_content?': type('string | null').describe(
      'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
    ),
  }).describe(
    'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
  ),
  subject: type('string').describe(
    'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  ),
  'text_body?': type('string | null').describe(
    'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
  ),
  'visual_blocks?': type(EmailVisualBlocksSchema)
    .or('unknown | null')
    .describe(
      'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
    ),
}).describe('An email message template.')

export type EmailTemplate = typeof EmailTemplateSchema.infer

export const WorkflowEmailStepSchema = type({
  'channel_group_key?': type('string | null').describe(
    'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
  ),
  'channel_key?': type('string | null').describe(
    "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
  ),
  'channel_overrides?': type(EmailChannelSettingsSchema)
    .or('unknown | null')
    .describe('A map of channel overrides for the channel step.'),
  'channel_type?': type("'email'").describe(
    'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this channel step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  'send_windows?': type(type(SendWindowSchema).array())
    .or('null')
    .describe(
      'A list of send window objects. Must include one send window object per day of the week.',
    ),
  template: EmailTemplateSchema,
  type: type("'channel'").describe('The type of the workflow step.'),
}).describe(
  'An email step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
)

export type WorkflowEmailStep = typeof WorkflowEmailStepSchema.infer

export const WorkflowAIAgentStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'halt_on_error?': type('boolean | null').describe(
      'Whether to halt the workflow if the AI fetch fails.',
    ),
    model: type(
      "'anthropic:claude-haiku-4-5' | 'anthropic:claude-sonnet-5' | 'anthropic:claude-opus-5' | 'anthropic:claude-sonnet-4-5' | 'anthropic:claude-sonnet-4-6' | 'anthropic:claude-opus-4-5' | 'anthropic:claude-opus-4-6' | 'openai:gpt-5.6-sol' | 'openai:gpt-5.6-terra' | 'openai:gpt-5.6-luna' | 'openai:gpt-5.2-chat-latest' | 'openai:gpt-5.2' | 'openai:gpt-5.2-pro'",
    ).describe('The AI model to use in `provider:model` format.'),
    request_prompt: type('string').describe(
      'The prompt template for the AI request. Supports Liquid templating.',
    ),
    'response_schema?': type('string | null').describe(
      'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
    ),
    response_type: type("'text' | 'json'").describe(
      'The type of response to expect from the AI model.',
    ),
    'web_search_enabled?': type('boolean | null').describe(
      'Whether to enable web search for the AI request.',
    ),
  }).describe('The settings for the AI agent step.'),
  type: type("'ai_agent'").describe('The type of the workflow step.'),
}).describe(
  "An AI agent function step. Fetches data from an AI model and merges it into the workflow's `data` scope for use in later steps. Supports Liquid templating in the prompt. Read more in the [docs](https://docs.knock.app/designing-workflows/ai-agent-function).",
)

export type WorkflowAIAgentStep = typeof WorkflowAIAgentStepSchema.infer

export const DurationSchema = type({
  unit: type("'minutes' | 'hours' | 'days' | 'weeks' | 'months'").describe('The unit of time.'),
  value: type('number.integer').describe('The value of the duration.'),
}).describe('A duration of time, represented as a unit and a value.')

export type Duration = typeof DurationSchema.infer

export const DelayTimeWindowSchema = type({
  day: type(
    "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
  ).describe('The day of the week.'),
  'from?': type('string | null').describe(
    'The time the window opens. When blank, the window is open all day.',
  ),
  type: type("'open' | 'closed'").describe(
    'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
  ),
  'until?': type('string | null').describe(
    'The time the window closes. When blank, the window is open until the end of the day.',
  ),
}).describe(
  'A time window for a delay step. Describes a single day and when the delay can resume on it.',
)

export type DelayTimeWindow = typeof DelayTimeWindowSchema.infer

export const WorkflowDelayStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this delay step.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'delay_for?': type(DurationSchema)
      .or('unknown | null')
      .describe(
        'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
      ),
    'delay_until_field_path?': type('string').describe(
      'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
    ),
    'delay_until_time_windows?': type(type(DelayTimeWindowSchema).array())
      .or('null')
      .describe(
        'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
      ),
    'workflow_version_mode?': type("'pinned' | 'latest' | null").describe(
      'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
    ),
  }).describe(
    'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
  ),
  type: type("'delay'").describe('The type of the workflow step.'),
}).describe(
  'A delay function step. Read more in the [docs](https://docs.knock.app/designing-workflows/delay-function).',
)

export type WorkflowDelayStep = typeof WorkflowDelayStepSchema.infer

export const WorkflowWaitForEventIntegrationSourceEventSchema = type({
  event_key: type('string').describe('The name of the event to wait for.'),
  event_type: type("'integration_source'").describe('The type of event to wait for.'),
  integration_source_key: type('string').describe(
    'The key of the integration source that emits the event to wait for.',
  ),
  'recipient_path?': type('string | null').describe(
    'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
  ),
}).describe('An integration source event to wait for.')

export type WorkflowWaitForEventIntegrationSourceEvent =
  typeof WorkflowWaitForEventIntegrationSourceEventSchema.infer

export const WorkflowWaitForEventMessageEventSchema = type({
  event_key: type
    .enumerated(
      'created',
      'queued',
      'sent',
      'not_sent',
      'delivered',
      'delivery_attempted',
      'undelivered',
      'bounced',
      'complaint',
      'read',
      'unread',
      'seen',
      'unseen',
      'archived',
      'unarchived',
      'interacted',
      'link_clicked',
    )
    .describe('The message lifecycle event to wait for.'),
  event_type: type("'message'").describe('The type of event to wait for.'),
  source_key: type('string').describe('The key of the message source to scope the wait to.'),
  source_type: type("'workflow' | 'broadcast' | 'guide'").describe(
    'The type of message source to scope the wait to.',
  ),
}).describe('A message event to wait for from a message source.')

export type WorkflowWaitForEventMessageEvent = typeof WorkflowWaitForEventMessageEventSchema.infer

export const WorkflowWaitForEventWorkflowEventSchema = type({
  event_key: type("'started' | 'completed'").describe('The workflow lifecycle event to wait for.'),
  event_type: type("'workflow'").describe('The type of event to wait for.'),
  source_key: type('string').describe(
    'The key of the workflow whose lifecycle event should match this wait.',
  ),
}).describe(
  'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
)

export type WorkflowWaitForEventWorkflowEvent = typeof WorkflowWaitForEventWorkflowEventSchema.infer

export const WorkflowWaitForEventAudienceEventSchema = type({
  audience_key: type('string').describe('The key of the audience to wait for membership changes.'),
  event_key: type("'enter' | 'exit'").describe('The audience membership transition to wait for.'),
  event_type: type("'audience'").describe('The type of event to wait for.'),
}).describe(
  'An audience membership event to wait for when a recipient enters or exits an audience.',
)

export type WorkflowWaitForEventAudienceEvent = typeof WorkflowWaitForEventAudienceEventSchema.infer

export const WorkflowWaitForEventRecipientEventSchema = type({
  'event_key?': type("'updated'").describe(
    'Recipient lifecycle event to wait for. Always "updated" today.',
  ),
  event_type: type("'recipient'").describe('The type of event to wait for.'),
}).describe('A recipient updated event to wait for from the workflow recipient.')

export type WorkflowWaitForEventRecipientEvent =
  typeof WorkflowWaitForEventRecipientEventSchema.infer

export const WorkflowWaitForEventStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type(
    type(
      type(
        type(
          type({
            event: WorkflowWaitForEventIntegrationSourceEventSchema,
            'expires_after?': type(DurationSchema)
              .or('unknown | null')
              .describe(
                'A duration object that describes how long to wait for a matching event before timing out.',
              ),
            'match_conditions?': type(
              type({
                'conditions?': type(ConditionSchema).array().describe('A list of conditions.'),
                'operator?': type("'and'").describe(
                  'The operator used to join the conditions in the group.',
                ),
              }),
            )
              .array()
              .describe(
                'A list of condition groups the incoming event must match to resolve the wait.',
              ),
            'on_match?': type("'continue' | 'halt'").describe(
              'The action to take when a matching event is received.',
            ),
            'on_timeout?': type("'continue' | 'halt'").describe(
              'The action to take when the wait expires before a match.',
            ),
          }).describe('Settings for waiting on an integration source event.'),
        ).or(
          type({
            event: WorkflowWaitForEventMessageEventSchema,
            'expires_after?': type(DurationSchema)
              .or('unknown | null')
              .describe(
                'A duration object that describes how long to wait for a matching event before timing out.',
              ),
            match_conditions: type(
              type(
                type({
                  'conditions?': type(ConditionSchema).array().describe('A list of conditions.'),
                  'operator?': type("'and'").describe(
                    'The operator used to join the conditions in the group.',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe(
                'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
              ),
            'on_match?': type("'continue' | 'halt'").describe(
              'The action to take when a matching event is received.',
            ),
            'on_timeout?': type("'continue' | 'halt'").describe(
              'The action to take when the wait expires before a match.',
            ),
          }).describe('Settings for waiting on a message event.'),
        ),
      ).or(
        type({
          event: WorkflowWaitForEventWorkflowEventSchema,
          'expires_after?': type(DurationSchema)
            .or('unknown | null')
            .describe(
              'A duration object that describes how long to wait for a matching event before timing out.',
            ),
          match_conditions: type(
            type(
              type({
                'conditions?': type(ConditionSchema).array().describe('A list of conditions.'),
                'operator?': type("'and'").describe(
                  'The operator used to join the conditions in the group.',
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe(
              'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
            ),
          'on_match?': type("'continue' | 'halt'").describe(
            'The action to take when a matching event is received.',
          ),
          'on_timeout?': type("'continue' | 'halt'").describe(
            'The action to take when the wait expires before a match.',
          ),
        }).describe('Settings for waiting on a workflow event.'),
      ),
    ).or(
      type({
        event: WorkflowWaitForEventAudienceEventSchema,
        'expires_after?': type(DurationSchema)
          .or('unknown | null')
          .describe(
            'A duration object that describes how long to wait for a matching event before timing out.',
          ),
        'match_conditions?': type(
          type({
            'conditions?': type(ConditionSchema).array().describe('A list of conditions.'),
            'operator?': type("'and'").describe(
              'The operator used to join the conditions in the group.',
            ),
          }),
        )
          .array()
          .describe(
            'A list of condition groups the incoming event must match to resolve the wait.',
          ),
        'on_match?': type("'continue' | 'halt'").describe(
          'The action to take when a matching event is received.',
        ),
        'on_timeout?': type("'continue' | 'halt'").describe(
          'The action to take when the wait expires before a match.',
        ),
      }).describe('Settings for waiting on an audience membership event.'),
    ),
  )
    .or(
      type({
        event: WorkflowWaitForEventRecipientEventSchema,
        'expires_after?': type(DurationSchema)
          .or('unknown | null')
          .describe(
            'A duration object that describes how long to wait for a matching event before timing out.',
          ),
        'match_conditions?': type(
          type({
            'conditions?': type(ConditionSchema).array().describe('A list of conditions.'),
            'operator?': type("'and'").describe(
              'The operator used to join the conditions in the group.',
            ),
          }),
        )
          .array()
          .describe(
            'A list of condition groups the incoming event must match to resolve the wait.',
          ),
        'on_match?': type("'continue' | 'halt'").describe(
          'The action to take when a matching event is received.',
        ),
        'on_timeout?': type("'continue' | 'halt'").describe(
          'The action to take when the wait expires before a match.',
        ),
      }).describe('Settings for waiting on a recipient change event.'),
    )
    .describe(
      'The settings for the wait for event step. When `event.event_type` is `message` or `workflow`, `match_conditions` is required.',
    ),
  type: type("'wait_for_event'").describe('The type of the workflow step.'),
}).describe(
  'A wait for event function step that pauses a workflow until a matching event is received.',
)

export type WorkflowWaitForEventStep = typeof WorkflowWaitForEventStepSchema.infer

export const WorkflowBatchStepSchema = type({
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'batch_execution_mode?': type("'accumulate' | 'flush_leading' | null").describe(
      'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
    ),
    'batch_items_max_limit?': type('number.integer | null').describe(
      'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
    ),
    'batch_items_render_limit?': type('number.integer | null').describe(
      'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
    ),
    'batch_key?': type('string | null').describe(
      'The data property to use to batch notifications per recipient.',
    ),
    'batch_order?': type("'asc' | 'desc' | null").describe(
      'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
    ),
    'batch_until_field_path?': type('string | null').describe(
      'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
    ),
    'batch_window?': type(DurationSchema)
      .or('unknown | null')
      .describe('The window of time to collect events in the batch. Must be 90 days or less.'),
    'batch_window_extension_limit?': type(DurationSchema)
      .or('unknown | null')
      .describe(
        'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
      ),
    'batch_window_type?': type("'fixed' | 'sliding' | null").describe(
      'The type of the batch window used. One of: `fixed` or `sliding`.',
    ),
    'workflow_version_mode?': type("'pinned' | 'latest' | null").describe(
      'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
    ),
  }).describe('The settings for the batch step.'),
  type: type("'batch'").describe('The type of the workflow step.'),
}).describe(
  'A batch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/batch-function).',
)

export type WorkflowBatchStep = typeof WorkflowBatchStepSchema.infer

export const RequestTemplateSchema = type({
  'body?': type('string | null').describe(
    'The body of the request. Only used for POST or PUT requests.',
  ),
  'headers?': type(
    type('string').describe(
      'A template string that should resolve to a JSON object representing the headers.',
    ),
  )
    .or(
      type(
        type({
          key: type('string').describe('The key of the header.'),
          value: type('string').describe('The value of the header.'),
        }),
      )
        .array()
        .describe(
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        ),
    )
    .describe('The headers of the request. Can be a template string or a list of key-value pairs.'),
  method: type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method of the request.',
  ),
  'query_params?': type(
    type('string').describe(
      'A template string that should resolve to a JSON object representing the query params.',
    ),
  )
    .or(
      type(
        type({
          key: type('string').describe('The key of the query param.'),
          value: type('string').describe('The value of the query param.'),
        }),
      )
        .array()
        .describe(
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        ),
    )
    .describe(
      'The query params of the request. Can be a template string or a list of key-value pairs.',
    ),
  url: type('string').describe('The URL of the request.'),
}).describe('A request template for a fetch function step.')

export type RequestTemplate = typeof RequestTemplateSchema.infer

export const WorkflowFetchStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: RequestTemplateSchema,
  type: type("'http_fetch'").describe('The type of the workflow step.'),
}).describe(
  "A fetch function step. Retrieves data from an external source and merges it into the workflow's `data` scope for use in later steps. Read more in the [docs](https://docs.knock.app/designing-workflows/fetch-function).",
)

export type WorkflowFetchStep = typeof WorkflowFetchStepSchema.infer

export const WorkflowUpdateDataStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    data: type('string').describe(
      "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
    ),
  }).describe('The settings for the update data step.'),
  type: type("'update_data'").describe('The type of the workflow step.'),
}).describe(
  "An update data function step. Merges data into the workflow's `data` scope for use in subsequent steps.",
)

export type WorkflowUpdateDataStep = typeof WorkflowUpdateDataStepSchema.infer

export const WorkflowUpdateObjectStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    recipient_gid: type('string').describe(
      'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
    ),
    update_properties: type('string').describe(
      'A JSON string or Liquid template that evaluates to the properties to update on the object.',
    ),
  }).describe('The settings for the update object step.'),
  type: type("'update_object'").describe('The type of the workflow step.'),
}).describe(
  'An update object step. Updates properties of a specific object referenced in the workflow.',
)

export type WorkflowUpdateObjectStep = typeof WorkflowUpdateObjectStepSchema.infer

export const WorkflowUpdateTenantStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'recipient_gid?': type('string | null').describe(
      "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
    ),
    recipient_mode: type("'current' | 'reference'").describe(
      "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
    ),
    update_properties: type('string').describe(
      'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
    ),
  }).describe('The settings for the update tenant step.'),
  type: type("'update_tenant'").describe('The type of the workflow step.'),
}).describe(
  'An update tenant step. Updates properties of a specific tenant referenced in the workflow.',
)

export type WorkflowUpdateTenantStep = typeof WorkflowUpdateTenantStepSchema.infer

export const WorkflowUpdateUserStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'recipient_gid?': type('string | null').describe(
      "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
    ),
    recipient_mode: type("'current' | 'reference'").describe(
      "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
    ),
    update_properties: type('string').describe(
      'A JSON string or Liquid template that evaluates to the properties to update on the user.',
    ),
  }).describe('The settings for the update user step.'),
  type: type("'update_user'").describe('The type of the workflow step.'),
}).describe(
  'An update user step. Updates properties of a specific user referenced in the workflow.',
)

export type WorkflowUpdateUserStep = typeof WorkflowUpdateUserStepSchema.infer

export const WorkflowThrottleStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    ),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
  ),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'throttle_key?': type('string | null').describe(
      'The data property to use to throttle notifications per recipient.',
    ),
    'throttle_limit?': type('number.integer | null').describe(
      'The maximum number of workflows to allow within the duration window. Defaults to 1.',
    ),
    'throttle_window?': type(type(DurationSchema).or('unknown | null'))
      .or('null')
      .describe('The duration of the throttle window.'),
    'throttle_window_field_path?': type('string | null').describe(
      'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
    ),
  }).describe('The settings for the throttle step.'),
  type: type("'throttle'").describe('The type of the workflow step.'),
}).describe(
  'A throttle function step. Read more in the [docs](https://docs.knock.app/designing-workflows/throttle-function).',
)

export type WorkflowThrottleStep = typeof WorkflowThrottleStepSchema.infer

export const WorkflowTriggerWorkflowStepSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this trigger workflow step.'),
  'description?': type('string | null').describe('A description for the workflow step.'),
  'name?': type('string | null').describe('A name for the workflow step.'),
  ref: type('string').describe(
    'The reference key of the workflow step. Must be unique per workflow.',
  ),
  settings: type({
    'actor?': type('string').describe('The actor to trigger the workflow with. Supports liquid.'),
    'cancellation_key?': type('string').describe(
      'The cancellation key to trigger the workflow with. Supports liquid.',
    ),
    'data?': type('string').describe('The data to be supplied to the workflow. Supports liquid.'),
    'recipients?': type('string').describe(
      'The recipients or recipient to trigger the workflow for. Supports liquid.',
    ),
    'tenant?': type('string').describe('The tenant to trigger the workflow with. Supports liquid.'),
    'workflow_key?': type('string').describe(
      'The key of the workflow to trigger. Supports liquid.',
    ),
  }).describe('The settings for the workflow trigger workflow step.'),
  type: type("'trigger_workflow'").describe('The type of the workflow step.'),
}).describe(
  'A workflow trigger function step. Read more in the [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).',
)

export type WorkflowTriggerWorkflowStep = typeof WorkflowTriggerWorkflowStepSchema.infer

export const WorkflowRandomCohortStepSchema = scope({
  WorkflowWebhookStepSchema: WorkflowWebhookStepSchema,
  WorkflowInAppFeedStepSchema: WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema: WorkflowInAppGuideStepSchema,
  WorkflowChatStepSchema: WorkflowChatStepSchema,
  WorkflowSmsStepSchema: WorkflowSmsStepSchema,
  WorkflowPushStepSchema: WorkflowPushStepSchema,
  WorkflowEmailStepSchema: WorkflowEmailStepSchema,
  WorkflowAIAgentStepSchema: WorkflowAIAgentStepSchema,
  WorkflowDelayStepSchema: WorkflowDelayStepSchema,
  WorkflowWaitForEventStepSchema: WorkflowWaitForEventStepSchema,
  WorkflowBatchStepSchema: WorkflowBatchStepSchema,
  WorkflowFetchStepSchema: WorkflowFetchStepSchema,
  WorkflowUpdateDataStepSchema: WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema: WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema: WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema: WorkflowUpdateUserStepSchema,
  WorkflowThrottleStepSchema: WorkflowThrottleStepSchema,
  WorkflowTriggerWorkflowStepSchema: WorkflowTriggerWorkflowStepSchema,
  ConditionGroupSchema: ConditionGroupSchema,
  WorkflowRandomCohortStepBranchSchema: [
    {
      'name?': ['string', '@', 'The name of the cohort branch.'],
      percentage: [
        'string',
        '@',
        'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
      ],
      'steps?': [
        'WorkflowStepSchema[]',
        '@',
        'A list of steps that will be executed for recipients assigned to this cohort.',
      ],
      'terminates?': [
        'boolean',
        '@',
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      ],
    },
    '@',
    'A cohort branch in an experiment step.',
  ],
  WorkflowRandomCohortStepSchema: [
    {
      cohort_branches: [
        'WorkflowRandomCohortStepBranchSchema[]',
        '@',
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      ],
      'cohort_key?': [
        'string | null',
        '@',
        'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
      ],
      'description?': [
        'string | null',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'random_cohort'", '@', 'The type of step.'],
    },
    '@',
    'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
  ],
  WorkflowStepSchema: [
    [
      'WorkflowWebhookStepSchema | WorkflowInAppFeedStepSchema | WorkflowInAppGuideStepSchema | WorkflowChatStepSchema | WorkflowSmsStepSchema | WorkflowPushStepSchema | WorkflowEmailStepSchema | WorkflowAIAgentStepSchema | WorkflowDelayStepSchema | WorkflowWaitForEventStepSchema | WorkflowBatchStepSchema | WorkflowFetchStepSchema',
      '|',
      'WorkflowUpdateDataStepSchema | WorkflowUpdateObjectStepSchema | WorkflowUpdateTenantStepSchema | WorkflowUpdateUserStepSchema | WorkflowThrottleStepSchema | WorkflowBranchStepSchema | WorkflowRandomCohortStepSchema | WorkflowTriggerWorkflowStepSchema',
    ],
    '@',
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  ],
  WorkflowBranchStepSchema: [
    {
      branches: [
        [
          [
            {
              'conditions?': [
                'ConditionGroupSchema | unknown | null',
                '@',
                'A set of conditions to be evaluated for this branch.',
              ],
              'name?': ['string', '@', 'The name of the branch.'],
              'steps?': [
                'WorkflowStepSchema[]',
                '@',
                'A list of steps that will be executed if the branch is chosen.',
              ],
              'terminates?': [
                'boolean',
                '@',
                'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
              ],
            },
            '@',
            'A branch in a branch step.',
          ],
          '[]',
        ],
        '@',
        'A list of workflow branches to be evaluated.',
      ],
      'description?': [
        'string',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'branch'", '@', 'The type of step.'],
    },
    '@',
    'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
  ],
}).export().WorkflowRandomCohortStepSchema

export type WorkflowRandomCohortStep = typeof WorkflowRandomCohortStepSchema.infer

export const WorkflowRandomCohortStepBranchSchema = scope({
  WorkflowWebhookStepSchema: WorkflowWebhookStepSchema,
  WorkflowInAppFeedStepSchema: WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema: WorkflowInAppGuideStepSchema,
  WorkflowChatStepSchema: WorkflowChatStepSchema,
  WorkflowSmsStepSchema: WorkflowSmsStepSchema,
  WorkflowPushStepSchema: WorkflowPushStepSchema,
  WorkflowEmailStepSchema: WorkflowEmailStepSchema,
  WorkflowAIAgentStepSchema: WorkflowAIAgentStepSchema,
  WorkflowDelayStepSchema: WorkflowDelayStepSchema,
  WorkflowWaitForEventStepSchema: WorkflowWaitForEventStepSchema,
  WorkflowBatchStepSchema: WorkflowBatchStepSchema,
  WorkflowFetchStepSchema: WorkflowFetchStepSchema,
  WorkflowUpdateDataStepSchema: WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema: WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema: WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema: WorkflowUpdateUserStepSchema,
  WorkflowThrottleStepSchema: WorkflowThrottleStepSchema,
  WorkflowTriggerWorkflowStepSchema: WorkflowTriggerWorkflowStepSchema,
  ConditionGroupSchema: ConditionGroupSchema,
  WorkflowRandomCohortStepBranchSchema: [
    {
      'name?': ['string', '@', 'The name of the cohort branch.'],
      percentage: [
        'string',
        '@',
        'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
      ],
      'steps?': [
        'WorkflowStepSchema[]',
        '@',
        'A list of steps that will be executed for recipients assigned to this cohort.',
      ],
      'terminates?': [
        'boolean',
        '@',
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      ],
    },
    '@',
    'A cohort branch in an experiment step.',
  ],
  WorkflowRandomCohortStepSchema: [
    {
      cohort_branches: [
        'WorkflowRandomCohortStepBranchSchema[]',
        '@',
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      ],
      'cohort_key?': [
        'string | null',
        '@',
        'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
      ],
      'description?': [
        'string | null',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'random_cohort'", '@', 'The type of step.'],
    },
    '@',
    'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
  ],
  WorkflowStepSchema: [
    [
      'WorkflowWebhookStepSchema | WorkflowInAppFeedStepSchema | WorkflowInAppGuideStepSchema | WorkflowChatStepSchema | WorkflowSmsStepSchema | WorkflowPushStepSchema | WorkflowEmailStepSchema | WorkflowAIAgentStepSchema | WorkflowDelayStepSchema | WorkflowWaitForEventStepSchema | WorkflowBatchStepSchema | WorkflowFetchStepSchema',
      '|',
      'WorkflowUpdateDataStepSchema | WorkflowUpdateObjectStepSchema | WorkflowUpdateTenantStepSchema | WorkflowUpdateUserStepSchema | WorkflowThrottleStepSchema | WorkflowBranchStepSchema | WorkflowRandomCohortStepSchema | WorkflowTriggerWorkflowStepSchema',
    ],
    '@',
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  ],
  WorkflowBranchStepSchema: [
    {
      branches: [
        [
          [
            {
              'conditions?': [
                'ConditionGroupSchema | unknown | null',
                '@',
                'A set of conditions to be evaluated for this branch.',
              ],
              'name?': ['string', '@', 'The name of the branch.'],
              'steps?': [
                'WorkflowStepSchema[]',
                '@',
                'A list of steps that will be executed if the branch is chosen.',
              ],
              'terminates?': [
                'boolean',
                '@',
                'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
              ],
            },
            '@',
            'A branch in a branch step.',
          ],
          '[]',
        ],
        '@',
        'A list of workflow branches to be evaluated.',
      ],
      'description?': [
        'string',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'branch'", '@', 'The type of step.'],
    },
    '@',
    'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
  ],
}).export().WorkflowRandomCohortStepBranchSchema

export type WorkflowRandomCohortStepBranch = typeof WorkflowRandomCohortStepBranchSchema.infer

export const WorkflowStepSchema = scope({
  WorkflowWebhookStepSchema: WorkflowWebhookStepSchema,
  WorkflowInAppFeedStepSchema: WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema: WorkflowInAppGuideStepSchema,
  WorkflowChatStepSchema: WorkflowChatStepSchema,
  WorkflowSmsStepSchema: WorkflowSmsStepSchema,
  WorkflowPushStepSchema: WorkflowPushStepSchema,
  WorkflowEmailStepSchema: WorkflowEmailStepSchema,
  WorkflowAIAgentStepSchema: WorkflowAIAgentStepSchema,
  WorkflowDelayStepSchema: WorkflowDelayStepSchema,
  WorkflowWaitForEventStepSchema: WorkflowWaitForEventStepSchema,
  WorkflowBatchStepSchema: WorkflowBatchStepSchema,
  WorkflowFetchStepSchema: WorkflowFetchStepSchema,
  WorkflowUpdateDataStepSchema: WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema: WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema: WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema: WorkflowUpdateUserStepSchema,
  WorkflowThrottleStepSchema: WorkflowThrottleStepSchema,
  WorkflowTriggerWorkflowStepSchema: WorkflowTriggerWorkflowStepSchema,
  ConditionGroupSchema: ConditionGroupSchema,
  WorkflowRandomCohortStepBranchSchema: [
    {
      'name?': ['string', '@', 'The name of the cohort branch.'],
      percentage: [
        'string',
        '@',
        'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
      ],
      'steps?': [
        'WorkflowStepSchema[]',
        '@',
        'A list of steps that will be executed for recipients assigned to this cohort.',
      ],
      'terminates?': [
        'boolean',
        '@',
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      ],
    },
    '@',
    'A cohort branch in an experiment step.',
  ],
  WorkflowRandomCohortStepSchema: [
    {
      cohort_branches: [
        'WorkflowRandomCohortStepBranchSchema[]',
        '@',
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      ],
      'cohort_key?': [
        'string | null',
        '@',
        'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
      ],
      'description?': [
        'string | null',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'random_cohort'", '@', 'The type of step.'],
    },
    '@',
    'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
  ],
  WorkflowStepSchema: [
    [
      'WorkflowWebhookStepSchema | WorkflowInAppFeedStepSchema | WorkflowInAppGuideStepSchema | WorkflowChatStepSchema | WorkflowSmsStepSchema | WorkflowPushStepSchema | WorkflowEmailStepSchema | WorkflowAIAgentStepSchema | WorkflowDelayStepSchema | WorkflowWaitForEventStepSchema | WorkflowBatchStepSchema | WorkflowFetchStepSchema',
      '|',
      'WorkflowUpdateDataStepSchema | WorkflowUpdateObjectStepSchema | WorkflowUpdateTenantStepSchema | WorkflowUpdateUserStepSchema | WorkflowThrottleStepSchema | WorkflowBranchStepSchema | WorkflowRandomCohortStepSchema | WorkflowTriggerWorkflowStepSchema',
    ],
    '@',
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  ],
  WorkflowBranchStepSchema: [
    {
      branches: [
        [
          [
            {
              'conditions?': [
                'ConditionGroupSchema | unknown | null',
                '@',
                'A set of conditions to be evaluated for this branch.',
              ],
              'name?': ['string', '@', 'The name of the branch.'],
              'steps?': [
                'WorkflowStepSchema[]',
                '@',
                'A list of steps that will be executed if the branch is chosen.',
              ],
              'terminates?': [
                'boolean',
                '@',
                'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
              ],
            },
            '@',
            'A branch in a branch step.',
          ],
          '[]',
        ],
        '@',
        'A list of workflow branches to be evaluated.',
      ],
      'description?': [
        'string',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'branch'", '@', 'The type of step.'],
    },
    '@',
    'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
  ],
}).export().WorkflowStepSchema

export type WorkflowStep = typeof WorkflowStepSchema.infer

export const WorkflowBranchStepSchema = scope({
  WorkflowWebhookStepSchema: WorkflowWebhookStepSchema,
  WorkflowInAppFeedStepSchema: WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema: WorkflowInAppGuideStepSchema,
  WorkflowChatStepSchema: WorkflowChatStepSchema,
  WorkflowSmsStepSchema: WorkflowSmsStepSchema,
  WorkflowPushStepSchema: WorkflowPushStepSchema,
  WorkflowEmailStepSchema: WorkflowEmailStepSchema,
  WorkflowAIAgentStepSchema: WorkflowAIAgentStepSchema,
  WorkflowDelayStepSchema: WorkflowDelayStepSchema,
  WorkflowWaitForEventStepSchema: WorkflowWaitForEventStepSchema,
  WorkflowBatchStepSchema: WorkflowBatchStepSchema,
  WorkflowFetchStepSchema: WorkflowFetchStepSchema,
  WorkflowUpdateDataStepSchema: WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema: WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema: WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema: WorkflowUpdateUserStepSchema,
  WorkflowThrottleStepSchema: WorkflowThrottleStepSchema,
  WorkflowTriggerWorkflowStepSchema: WorkflowTriggerWorkflowStepSchema,
  ConditionGroupSchema: ConditionGroupSchema,
  WorkflowRandomCohortStepBranchSchema: [
    {
      'name?': ['string', '@', 'The name of the cohort branch.'],
      percentage: [
        'string',
        '@',
        'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
      ],
      'steps?': [
        'WorkflowStepSchema[]',
        '@',
        'A list of steps that will be executed for recipients assigned to this cohort.',
      ],
      'terminates?': [
        'boolean',
        '@',
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      ],
    },
    '@',
    'A cohort branch in an experiment step.',
  ],
  WorkflowRandomCohortStepSchema: [
    {
      cohort_branches: [
        'WorkflowRandomCohortStepBranchSchema[]',
        '@',
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      ],
      'cohort_key?': [
        'string | null',
        '@',
        'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
      ],
      'description?': [
        'string | null',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'random_cohort'", '@', 'The type of step.'],
    },
    '@',
    'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
  ],
  WorkflowStepSchema: [
    [
      'WorkflowWebhookStepSchema | WorkflowInAppFeedStepSchema | WorkflowInAppGuideStepSchema | WorkflowChatStepSchema | WorkflowSmsStepSchema | WorkflowPushStepSchema | WorkflowEmailStepSchema | WorkflowAIAgentStepSchema | WorkflowDelayStepSchema | WorkflowWaitForEventStepSchema | WorkflowBatchStepSchema | WorkflowFetchStepSchema',
      '|',
      'WorkflowUpdateDataStepSchema | WorkflowUpdateObjectStepSchema | WorkflowUpdateTenantStepSchema | WorkflowUpdateUserStepSchema | WorkflowThrottleStepSchema | WorkflowBranchStepSchema | WorkflowRandomCohortStepSchema | WorkflowTriggerWorkflowStepSchema',
    ],
    '@',
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  ],
  WorkflowBranchStepSchema: [
    {
      branches: [
        [
          [
            {
              'conditions?': [
                'ConditionGroupSchema | unknown | null',
                '@',
                'A set of conditions to be evaluated for this branch.',
              ],
              'name?': ['string', '@', 'The name of the branch.'],
              'steps?': [
                'WorkflowStepSchema[]',
                '@',
                'A list of steps that will be executed if the branch is chosen.',
              ],
              'terminates?': [
                'boolean',
                '@',
                'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
              ],
            },
            '@',
            'A branch in a branch step.',
          ],
          '[]',
        ],
        '@',
        'A list of workflow branches to be evaluated.',
      ],
      'description?': [
        'string',
        '@',
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      ],
      'name?': ['string | null', '@', 'A name for the workflow step.'],
      ref: ['string', '@', 'The reference key of the workflow step. Must be unique per workflow.'],
      type: ["'branch'", '@', 'The type of step.'],
    },
    '@',
    'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
  ],
}).export().WorkflowBranchStepSchema

export type WorkflowBranchStep = typeof WorkflowBranchStepSchema.infer

export const MessageTypeVariantSchema = type({
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(MessageTypeBooleanFieldSchema).or(MessageTypeButtonFieldSchema),
                        ).or(MessageTypeColorFieldSchema),
                      ).or(MessageTypeImageFieldSchema),
                    ).or(MessageTypeJsonFieldSchema),
                  ).or(MessageTypeListFieldSchema),
                ).or(MessageTypeMarkdownFieldSchema),
              ).or(MessageTypeMultiSelectFieldSchema),
            ).or(MessageTypeNumberFieldSchema),
          ).or(MessageTypeSelectFieldSchema),
        ).or(MessageTypeTextFieldSchema),
      ).or(MessageTypeTextareaFieldSchema),
    ).or(MessageTypeUrlFieldSchema),
  )
    .array()
    .describe('The field types available for the variant.'),
  key: type('string').describe(
    'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the variant. Must be at maximum 255 characters in length.',
  ),
}).describe('A variant of a message type.')

export type MessageTypeVariant = typeof MessageTypeVariantSchema.infer

export const MessageTypeRequestSchema = type({
  description: type('string | null').describe(
    'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
  ),
  'icon_name?': type('string').describe('The icon name of the message type.'),
  name: type('string').describe(
    'A name for the message type. Must be at maximum 255 characters in length.',
  ),
  preview: type('string').describe('An HTML/liquid template for the message type preview.'),
  'semver?': type('string').describe('The semantic version of the message type.'),
  'variants?': type(MessageTypeVariantSchema).array().describe('The variants of the message type.'),
}).describe('A request to create a message type.')

export type MessageTypeRequest = typeof MessageTypeRequestSchema.infer

export const VariableRequestSchema = type({
  'description?': type('string | null').describe(
    'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
  ),
  'environment_values?': type({ '[string]': 'string | null' }).describe(
    'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
  ),
  type: type("'public' | 'secret'").describe(
    'The type of the variable. Required, and it cannot be changed after the variable is created.',
  ),
  'value?': type('string | null').describe(
    'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
  ),
}).describe('A request to create or update a variable.')

export type VariableRequest = typeof VariableRequestSchema.infer

export const GoalConditionSchema = type({
  event: type(WorkflowWaitForEventIntegrationSourceEventSchema)
    .or(WorkflowWaitForEventAudienceEventSchema)
    .describe('The event to track. Supports integration_source and audience event types.'),
  'match_conditions?': type(ConditionGroupSchema)
    .array()
    .describe(
      'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
    ),
}).describe('A goal condition consisting of a polymorphic event and optional match conditions.')

export type GoalCondition = typeof GoalConditionSchema.infer

export const GoalSchema = type({
  condition: GoalConditionSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the goal was created. (read-only).'),
  'description?': type('string | null').describe(
    'An optional description for the goal. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe(
    'The slug of the environment in which the goal exists. (read-only).',
  ),
  key: type('string').describe(
    'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  ),
  name: type('string').describe(
    'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  ),
  sha: type('string').describe('The SHA hash of the goal data. (read-only).'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the goal was last updated. (read-only).'),
}).describe(
  'A goal defines an event condition that is tracked and attributed to messaging resources.',
)

export type Goal = typeof GoalSchema.infer

export const PaginatedGoalResponseSchema = type({
  entries: type(GoalSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Goal. Contains a list of entries and page information.')

export type PaginatedGoalResponse = typeof PaginatedGoalResponseSchema.infer

export const GoalAttachmentRequestSchema = type({
  'attribution_window_days?': type('number.integer >= 1 & number.integer <= 30').describe(
    'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
  ),
}).describe('Settings for the goal attachment.')

export type GoalAttachmentRequest = typeof GoalAttachmentRequestSchema.infer

export const SourceEventActionMappingSchema = type({
  'action_parameters?': type('unknown | null').describe(
    'The action-specific parameters for the mapping.',
  ),
  action_type: type(
    "'workflows_trigger' | 'users_identify' | 'users_delete' | 'objects_set' | 'objects_delete' | 'objects_subscribe' | 'objects_unsubscribe' | 'tenants_set' | 'tenants_delete' | 'audiences_add_member' | 'audiences_remove_member'",
  ).describe('The action that is performed when this mapping matches a source event.'),
  active: type('boolean').describe(
    'Whether the mapping is active. Inactive mappings are skipped during execution.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the mapping was created.'),
  event_type: type('string').describe('The decoded event type that triggers the action.'),
  is_deleted: type('boolean').describe(
    "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the mapping was last updated.'),
}).describe('An action mapping attached to a source event.')

export type SourceEventActionMapping = typeof SourceEventActionMappingSchema.infer

export const SourcePreprocessScriptSchema = type({
  language: type("'javascript'").describe(
    'The programming language used by the preprocess script.',
  ),
  source: type('string').describe('The source code for the preprocess script.'),
}).describe('A script that runs before source events are mapped.')

export type SourcePreprocessScript = typeof SourcePreprocessScriptSchema.infer

export const SourceEnvironmentSettingsSchema = type({
  mappings: type(SourceEventActionMappingSchema)
    .array()
    .describe('Event action mappings configured for this source in the environment.'),
  settings: type({
    'endpoint?': type('string').describe(
      'The public endpoint that receives source events for this environment.',
    ),
    'enforce_idempotency?': type('boolean | null').describe(
      'Whether the source processes events idempotently (CDP legacy sources only).',
    ),
    'enforce_verification?': 'boolean',
    'event_type_path?': 'string | null',
    'handle_identifies?': type('boolean | null').describe(
      'Whether the source processes identify calls (CDP legacy sources only).',
    ),
    'idempotency_key_path?': 'string | null',
    'preprocess_script?': type(SourcePreprocessScriptSchema)
      .or('null')
      .describe('The resolved preprocess script for this source environment, if configured.'),
    'timestamp_path?': 'string | null',
    '+': 'delete',
  }).describe(
    'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when these environment settings were last updated.'),
}).describe('Environment-specific settings for a source.')

export type SourceEnvironmentSettings = typeof SourceEnvironmentSettingsSchema.infer

export const SourceSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the source was created.'),
  'custom_image_url?': type('string | null').describe(
    'An optional URL for a custom image representing the source.',
  ),
  'description?': type('string | null').describe('An optional description of the source.'),
  environment_settings: type({ '[string]': SourceEnvironmentSettingsSchema }).describe(
    'Per-environment settings keyed by environment slug.',
  ),
  key: type('string').describe('The unique key for the source within the project.'),
  name: type('string').describe('The human-readable name of the source.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the source was last updated.'),
}).describe('A source that receives external events and maps them to Knock actions.')

export type Source = typeof SourceSchema.infer

export const WrappedSourceResponseSchema = type({ source: SourceSchema }).describe(
  'Wraps the Source response under the `source` key.',
)

export type WrappedSourceResponse = typeof WrappedSourceResponseSchema.infer

export const RequestTemplateQueryParamsStringSchema = type('string').describe(
  'A template string that should resolve to a JSON object representing the query params.',
)

export type RequestTemplateQueryParamsString = typeof RequestTemplateQueryParamsStringSchema.infer

export const GuideActivationUrlPatternSchema = type({
  directive: type("'allow' | 'block'").describe(
    'Whether to allow or block the guide at the specified location.',
  ),
  'pathname?': type('string').describe(
    'The URL pathname pattern to match against. Must be a valid URI path.',
  ),
  'search?': type('string').describe(
    "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
  ),
}).describe(
  "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
)

export type GuideActivationUrlPattern = typeof GuideActivationUrlPatternSchema.infer

export const GuideStepSchema = type({
  'name?': type('string').describe('A name for the step.'),
  ref: type('string').describe(
    'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  schema_key: type('string').describe('The key of the template schema to use for this step.'),
  schema_semver: type('string').describe('The semantic version of the template schema to use.'),
  schema_variant_key: type('string').describe('The key of the template schema variant to use.'),
  'values?': type('unknown').describe(
    "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
  ),
}).describe('A step in a guide that corresponds to a piece of UI and its content.')

export type GuideStep = typeof GuideStepSchema.infer

export const GuideRequestSchema = type({
  'activation_url_patterns?': type(GuideActivationUrlPatternSchema)
    .array()
    .describe('A list of activation url patterns that describe when the guide should be shown.'),
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the guide was archived.'),
  channel_key: type('string').describe('The key of the channel in which the guide exists.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the guide was deleted.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
  ),
  'guide_audience_conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
    ),
  name: type('string').describe(
    'A name for the guide. Must be at maximum 255 characters in length.',
  ),
  steps: type(GuideStepSchema).array().describe('A list of guide step objects in the guide.'),
  'tags?': type('string[]').describe(
    'Use tags to organize resources internally within your account. For example, by team or product area.',
  ),
  'target_audience_key?': type('string | null').describe(
    'The key of the target audience for the guide. When not set, will default to targeting all users.',
  ),
  'target_property_conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
    ),
}).describe('A request to create or update a guide.')

export type GuideRequest = typeof GuideRequestSchema.infer

export const WebhookSchema = type({
  active: type('boolean').describe('Whether the webhook is currently active.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the webhook was created.'),
  'description?': type('string | null').describe('An optional description of the webhook.'),
  event_types: type('string[]').describe(
    'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
  ),
  id: type('string.uuid').describe('The unique identifier for the webhook.'),
  'secret_key?': type('string | null').describe(
    'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the webhook was last updated.'),
  url: type('string').describe('The URL that the webhook will send events to.'),
}).describe('An outbound webhook that receives event notifications.')

export type Webhook = typeof WebhookSchema.infer

export const MemberUserSchema = type({
  'avatar_url?': type('string | null').describe("The URL of the user's avatar image."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the user was created.'),
  email: type('string.email').describe("The user's email address."),
  id: type('string.uuid').describe("The user's unique identifier."),
  'name?': type('string | null').describe("The user's display name."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the user was last updated.'),
}).describe(
  'Information about a user within the Knock dashboard. Not to be confused with an external user (recipient) of a workflow.',
)

export type MemberUser = typeof MemberUserSchema.infer

export const GoalCompletedEventSchema = type({
  event_type: type("'goal_completed'").describe('The type of event.'),
}).describe("The workflow's attached goal completed.")

export type GoalCompletedEvent = typeof GoalCompletedEventSchema.infer

export const ExitCriteriaIntegrationSourceEventSchema = type({
  event_key: type('string').describe('The name of the event.'),
  event_type: type("'integration_source'").describe('The type of event.'),
  integration_source_key: type('string').describe(
    'The key of the integration source that emits the event.',
  ),
  recipient_path: type('string').describe(
    'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
  ),
}).describe('An integration source event that exits the run.')

export type ExitCriteriaIntegrationSourceEvent =
  typeof ExitCriteriaIntegrationSourceEventSchema.infer

export const ExitCriteriaSchema = type(
  type(
    type(
      type({
        event: type(type(GoalCompletedEventSchema).or(ExitCriteriaIntegrationSourceEventSchema))
          .or(WorkflowWaitForEventAudienceEventSchema)
          .describe(
            'The event to track. Supports goal_completed, integration_source, and audience.',
          ),
        'match_conditions?': type(ConditionGroupSchema)
          .array()
          .describe(
            'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
          ),
      }).describe('A goal condition: an event plus optional match conditions.'),
    ).array(),
  ).and(type('unknown[] <= 5')),
)
  .or('null')
  .describe(
    'Exits in-flight workflow runs when any entry matches. Each entry is a goal condition. At most five entries.',
  )

export type ExitCriteria = typeof ExitCriteriaSchema.infer

export const AudienceTriggerSchema = type({
  audience_action_type: type("'member_added'").describe(
    'The action type that triggers the workflow.',
  ),
  audience_key: type('string').describe(
    'The unique key of the audience that triggers the workflow.',
  ),
  type: type("'audience'").describe('The trigger event type.'),
}).describe(
  'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
)

export type AudienceTrigger = typeof AudienceTriggerSchema.infer

export const TriggerParametersSchema = type(
  type({
    'actor?': type('string | null').describe(
      'A liquid template string that will be evaluated to determine the actor.',
    ),
    'cancellation_key?': type('string | null').describe(
      'A liquid template string that will be evaluated to determine the cancellation key.',
    ),
    'data?': type('string | null').describe(
      'A liquid template string that will be evaluated and passed as the data payload.',
    ),
    'recipients?': type('string | null').describe(
      'A liquid template string that will be evaluated to determine recipients.',
    ),
    'tenant?': type('string | null').describe(
      'A liquid template string that will be evaluated to determine the tenant.',
    ),
  }),
)
  .or('null')
  .describe('Optional parameters to customize the triggered workflow run.')

export type TriggerParameters = typeof TriggerParametersSchema.infer

export const SourceEventTriggerSchema = type({
  event_name: type('string').describe('The name of the event that triggers the workflow.'),
  event_type: type("'track'").describe("The type of event. Currently only 'track' is supported."),
  integration_source_id: type('string.uuid').describe(
    'The ID of the integration source that emits the event.',
  ),
  'trigger_parameters?': TriggerParametersSchema,
  type: type("'source_event'").describe('The trigger event type.'),
}).describe(
  'A source event trigger that triggers the workflow when an event is received from an integration source. Read more in the [docs](https://docs.knock.app/integrations/sources/streams).',
)

export type SourceEventTrigger = typeof SourceEventTriggerSchema.infer

export const WorkflowTriggerEventsSchema = type(
  type(AudienceTriggerSchema).and({ type: "'audience'" }),
)
  .or(type(SourceEventTriggerSchema).and({ type: "'source_event'" }))
  .describe(
    'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
  )

export type WorkflowTriggerEvents = typeof WorkflowTriggerEventsSchema.infer

export const ShowWorkflowResponseSchema = type({
  active: type('boolean').describe(
    'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
  ),
  'categories?': type('string[]').describe(
    'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was created. (read-only).'),
  'created_by?': type(MemberUserSchema)
    .or('unknown | null')
    .describe(
      'Information about the user who created the workflow. Only included in detailed views. (read-only).',
    ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was deleted. (read-only).'),
  'description?': type('string').describe(
    'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe(
    'The slug of the environment in which the workflow exists. (read-only).',
  ),
  'exit_criteria?': ExitCriteriaSchema,
  key: type('string').describe(
    'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the workflow. Must be at maximum 255 characters in length.',
  ),
  'settings?': type({
    'is_commercial?': type('boolean').describe(
      'Whether the workflow is commercial. Defaults to false.',
    ),
    'override_preferences?': type('boolean').describe(
      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
    ),
  }).describe('A map of workflow settings.'),
  sha: type('string').describe('The SHA hash of the workflow data. (read-only).'),
  steps: type(WorkflowStepSchema)
    .array()
    .describe('A list of workflow step objects in the workflow.'),
  'tags?': type('string[]').describe(
    'Use tags to organize resources internally within your account. For example, by team or product area.',
  ),
  'trigger_data_json_schema?': type('unknown').describe(
    "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
  ),
  'trigger_events?': type(WorkflowTriggerEventsSchema)
    .array()
    .describe(
      'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    ),
  'trigger_frequency?': type(
    "'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant'",
  ).describe(
    'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was last updated. (read-only).'),
  'updated_by?': type(MemberUserSchema)
    .or('unknown | null')
    .describe(
      'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
    ),
  valid: type('boolean').describe(
    'Whether the workflow and its steps are in a valid state. (read-only).',
  ),
}).describe('A workflow object.')

export type ShowWorkflowResponse = typeof ShowWorkflowResponseSchema.infer

export const StaticAudienceRequestSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('A description of the audience.'),
  name: type('string').describe('The name of the audience.'),
  type: type("'static'").describe('The type of audience. Set to `static` for static audiences.'),
}).describe('Request body for creating/updating a static audience.')

export type StaticAudienceRequest = typeof StaticAudienceRequestSchema.infer

export const AudienceConditionSchema = type({
  'argument?': type('string | null').describe(
    'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
  ),
  operator: type
    .enumerated(
      'equal_to',
      'not_equal_to',
      'greater_than',
      'less_than',
      'greater_than_or_equal_to',
      'less_than_or_equal_to',
      'contains',
      'not_contains',
      'contains_all',
      'not_contains_all',
      'is_timestamp_before',
      'is_timestamp_on_or_after',
      'is_timestamp_between',
      'is_between',
      'empty',
      'not_empty',
      'exists',
      'not_exists',
      'is_timestamp',
      'is_timestamp_before_now',
      'is_timestamp_on_or_after_now',
      'is_audience_member',
      'is_not_audience_member',
    )
    .describe(
      "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
    ),
  property: type('string').describe(
    'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
  ),
}).describe('A condition to evaluate for audience membership.')

export type AudienceCondition = typeof AudienceConditionSchema.infer

export const DynamicAudienceRequestSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('A description of the audience.'),
  name: type('string').describe('The name of the audience.'),
  'segments?': type(
    type(
      type({
        conditions: type(type(AudienceConditionSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'A list of conditions within this segment, joined by AND. At most 10 conditions.',
          ),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR. At most 10 segments.',
    ),
  type: type("'dynamic'").describe('The type of audience. Set to `dynamic` for dynamic audiences.'),
}).describe('Request body for creating/updating a dynamic audience.')

export type DynamicAudienceRequest = typeof DynamicAudienceRequestSchema.infer

export const AudienceRequestSchema = type(
  type(StaticAudienceRequestSchema).and({ type: "'static'" }),
)
  .or(type(DynamicAudienceRequestSchema).and({ type: "'dynamic'" }))
  .describe(
    'An audience object with attributes to create or update an audience. Use `type: static` for audiences with explicitly managed members, or `type: dynamic` for audiences with segment-based membership.',
  )

export type AudienceRequest = typeof AudienceRequestSchema.infer

export const InlineIdentifyUserRequestSchema = type({
  'email?': type('string | null').describe('The email address to set on the user.'),
  id: type('string').describe('The ID of the user.'),
  'name?': type('string | null').describe('The display name to set on the user.'),
  '+': 'reject',
}).describe(
  'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
)

export type InlineIdentifyUserRequest = typeof InlineIdentifyUserRequestSchema.infer

export const WorkflowSchema = type({
  active: type('boolean').describe(
    'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
  ),
  'categories?': type('string[]').describe(
    'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was created. (read-only).'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was deleted. (read-only).'),
  'description?': type('string').describe(
    'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe(
    'The slug of the environment in which the workflow exists. (read-only).',
  ),
  'exit_criteria?': ExitCriteriaSchema,
  key: type('string').describe(
    'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the workflow. Must be at maximum 255 characters in length.',
  ),
  'settings?': type({
    'is_commercial?': type('boolean').describe(
      'Whether the workflow is commercial. Defaults to false.',
    ),
    'override_preferences?': type('boolean').describe(
      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
    ),
  }).describe('A map of workflow settings.'),
  sha: type('string').describe('The SHA hash of the workflow data. (read-only).'),
  steps: type(WorkflowStepSchema)
    .array()
    .describe('A list of workflow step objects in the workflow.'),
  'tags?': type('string[]').describe(
    'Use tags to organize resources internally within your account. For example, by team or product area.',
  ),
  'trigger_data_json_schema?': type('unknown').describe(
    "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
  ),
  'trigger_events?': type(WorkflowTriggerEventsSchema)
    .array()
    .describe(
      'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    ),
  'trigger_frequency?': type(
    "'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant'",
  ).describe(
    'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the workflow was last updated. (read-only).'),
  valid: type('boolean').describe(
    'Whether the workflow and its steps are in a valid state. (read-only).',
  ),
}).describe(
  'A workflow object. Read more in the [docs](https://docs.knock.app/concepts/workflows).',
)

export type Workflow = typeof WorkflowSchema.infer

export const WarehouseSyncChangeTrackingSchema = type({
  'is_deleted_column?': type('string | null').describe(
    'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
  ),
  'last_modified_column?': type('string | null').describe(
    'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
  ),
}).describe('How the sync detects changed and deleted rows.')

export type WarehouseSyncChangeTracking = typeof WarehouseSyncChangeTrackingSchema.infer

export const WarehouseSyncMappingSchema = type({
  'on_null?': type("'set_null' | 'preserve'").describe(
    'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
  ),
  source_column: type('string').describe(
    'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
  ),
  target_field: type('string').describe('The Knock field to write the value to.'),
}).describe('Maps one column from the warehouse to one field in Knock.')

export type WarehouseSyncMapping = typeof WarehouseSyncMappingSchema.infer

export const WarehouseSyncSourceSchema = type({
  mode: type("'relation' | 'sql'").describe(
    'Whether the sync reads a table or view, or a SQL query.',
  ),
  'name?': type('string | null').describe(
    'The name of the table or view. Required when `mode` is `relation`.',
  ),
  'query?': type('string | null').describe('The SQL query to read. Required when `mode` is `sql`.'),
  'schema?': type('string | null').describe(
    'The schema of the table or view. Required when `mode` is `relation`.',
  ),
}).describe(
  'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
)

export type WarehouseSyncSource = typeof WarehouseSyncSourceSchema.infer

export const WarehouseSyncTargetSchema = type(
  type({
    'audience_key?': type('string | null').describe(
      'The key of the static audience the rows become members of.',
    ),
    'collection?': type('string | null').describe('The object collection the rows are written to.'),
  }),
)
  .or('null')
  .describe(
    'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
  )

export type WarehouseSyncTarget = typeof WarehouseSyncTargetSchema.infer

export const WarehouseSyncSchema = type({
  'change_tracking?': WarehouseSyncChangeTrackingSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the sync was created. (read-only).'),
  'description?': type('string | null').describe(
    'An optional description of the sync. Maximum of 280 characters allowed.',
  ),
  enabled: type('boolean').describe('Whether the sync runs on its schedule.'),
  environment: type('string').describe(
    'The slug of the environment the sync belongs to. (read-only).',
  ),
  frequency_minutes: type('10 | 15 | 60 | 360 | 720 | 1440').describe(
    'How often the sync runs, in minutes.',
  ),
  has_unpublished_changes: type('boolean').describe(
    "Whether the sync has a draft that hasn't been published.",
  ),
  key: type('string').describe('The unique key of the sync in its environment.'),
  'last_failure?': type(
    type({
      'message?': type('string').describe('What went wrong.'),
      'stage?': type("'extract' | 'load' | 'apply'").describe(
        'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
      ),
    }),
  )
    .or('null')
    .describe('The last run failure, cleared when a run succeeds.'),
  'last_published_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the sync was last published.'),
  mappings: type(WarehouseSyncMappingSchema).array().describe('How columns map to Knock fields.'),
  name: type('string').describe(
    'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
  ),
  'primary_key_column?': type('string | null').describe(
    'The column that uniquely identifies each row.',
  ),
  'publish_error?': type('string | null').describe(
    "Why the last publish didn't go live, when it failed.",
  ),
  sha: type('string').describe("The SHA hash of the sync's definition. (read-only)."),
  'source?': WarehouseSyncSourceSchema,
  status: type(
    "'draft' | 'publishing' | 'delivery_failed' | 'paused' | 'needs_attention' | 'live'",
  ).describe('The status of the sync.'),
  'target?': WarehouseSyncTargetSchema,
  target_type: type(
    "'user' | 'tenant' | 'object' | 'static_audience_membership' | 'subscription'",
  ).describe("What each row becomes in Knock. Can't change after creation."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the returned version was saved. (read-only).'),
  version_id: type('string.uuid').describe(
    'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
  ),
  warehouse_key: type('string').describe(
    "The key of the warehouse the sync reads from. Can't change after creation.",
  ),
}).describe(
  'A warehouse sync reads rows from a warehouse on a schedule and writes them to Knock as users, tenants, objects, audience members, or subscriptions.',
)

export type WarehouseSync = typeof WarehouseSyncSchema.infer

export const GoalResourceAttachmentSchema = type({
  attribution_window_days: type('number.integer >= 1 & number.integer <= 30').describe(
    'The number of days after a message is sent in which a goal completion is attributed to it.',
  ),
  goal_key: type('string').describe('The key of the attached goal.'),
  resource_key: type('string').describe('The key of the workflow, guide, or broadcast.'),
  resource_type: type("'workflow' | 'guide' | 'broadcast'").describe(
    'The type of resource the goal is attached to.',
  ),
}).describe(
  'A goal attached to a workflow, guide, or broadcast in one environment. An attachment goes live without a commit.',
)

export type GoalResourceAttachment = typeof GoalResourceAttachmentSchema.infer

export const VariableSchema = type({
  'description?': type('string | null').describe('The description of the variable.'),
  'environment_values?': type({ '[string]': 'string | null' }).describe(
    'A map of environment slugs to their override values. Only present for project-scoped responses.',
  ),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the variable was created.'),
  key: type('string').describe('The key of the variable.'),
  type: type("'public' | 'secret'").describe('The type of the variable.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the variable was last updated.'),
  'value?': type('string | null').describe(
    'The default value of the variable. For secret variables, this is obfuscated.',
  ),
}).describe('An environment variable object.')

export type Variable = typeof VariableSchema.infer

export const PaginatedVariableResponseSchema = type({
  entries: type(VariableSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Variable. Contains a list of entries and page information.')

export type PaginatedVariableResponse = typeof PaginatedVariableResponseSchema.infer

export const WarehouseSchema = type({
  'connection_error?': type('unknown | null').describe(
    'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
  ),
  'connection_settings?': type('unknown | null').describe(
    'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
  ),
  connection_status: type(
    "'not_configured' | 'key_not_installed' | 'failed' | 'connecting' | 'untested' | 'connected'",
  ).describe("The status of the warehouse's connection."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the warehouse was created.'),
  key: type('string').describe('The unique key of the warehouse.'),
  'last_tested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the connection was last tested.'),
  name: type('string').describe('The name of the warehouse.'),
  type: type("'redshift' | 'snowflake' | 'postgres' | 'bigquery'").describe(
    'The type of data warehouse.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the warehouse was last updated.'),
}).describe(
  'A warehouse is one database in your data warehouse that Knock reads from. Warehouses belong to the project and are shared by every environment.',
)

export type Warehouse = typeof WarehouseSchema.infer

export const DetachGoalResponseSchema = type({
  result: type('string').describe('The result of the detach operation.'),
}).describe('The response from detaching a goal.')

export type DetachGoalResponse = typeof DetachGoalResponseSchema.infer

export const WrappedTranslationResponseSchema = type({ translation: TranslationSchema }).describe(
  'Wraps the Translation response under the `translation` key.',
)

export type WrappedTranslationResponse = typeof WrappedTranslationResponseSchema.infer

export const WorkflowBranchStepBranchSchema = type({
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe('A set of conditions to be evaluated for this branch.'),
  'name?': type('string').describe('The name of the branch.'),
  'steps?': type(WorkflowStepSchema)
    .array()
    .describe('A list of steps that will be executed if the branch is chosen.'),
  'terminates?': type('boolean').describe(
    'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
  ),
}).describe('A branch in a branch step.')

export type WorkflowBranchStepBranch = typeof WorkflowBranchStepBranchSchema.infer

export const WrappedEmailLayoutRequestRequestSchema = type({
  email_layout: EmailLayoutRequestSchema,
}).describe('Wraps the EmailLayoutRequest request under the email_layout key.')

export type WrappedEmailLayoutRequestRequest = typeof WrappedEmailLayoutRequestRequestSchema.infer

export const ChannelGroupRuleRequestSchema = type({
  'argument?': type('string | null').describe(
    'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
  ),
  channel_key: type('string').describe('The key of the channel this rule applies to.'),
  'index?': type('number.integer').describe(
    'The order index of this rule within the channel group.',
  ),
  'operator?': type(
    type.enumerated(
      'equal_to',
      'not_equal_to',
      'greater_than',
      'less_than',
      'greater_than_or_equal_to',
      'less_than_or_equal_to',
      'contains',
      'not_contains',
      'contains_all',
      'not_contains_all',
      'is_timestamp_before',
      'is_timestamp_on_or_after',
      'is_timestamp_between',
      'is_between',
      'empty',
      'not_empty',
      'exists',
      'not_exists',
      'is_timestamp',
      'is_timestamp_before_now',
      'is_timestamp_on_or_after_now',
      'is_audience_member',
      'is_not_audience_member',
      'is_in_random_cohort',
    ),
  )
    .or('null')
    .describe(
      'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
    ),
  rule_type: type("'if' | 'unless' | 'always'").describe(
    'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
  ),
  'variable?': type('string | null').describe(
    'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
  ),
}).describe('A rule that determines if a channel should be executed as part of a channel group.')

export type ChannelGroupRuleRequest = typeof ChannelGroupRuleRequestSchema.infer

export const ChannelGroupRequestSchema = type({
  'channel_rules?': type(ChannelGroupRuleRequestSchema)
    .array()
    .describe('Rules for determining which channels should be used.'),
  channel_type: type(
    "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http'",
  ).describe('The type of channels contained in this group.'),
  name: type('string').describe('The human-readable name of the channel group.'),
  'operator?': type("'any' | 'all'").describe(
    "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
  ),
  'visible_in?': type("'workflow' | 'broadcast'")
    .array()
    .describe(
      'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
    ),
}).describe('A request to create or update a channel group.')

export type ChannelGroupRequest = typeof ChannelGroupRequestSchema.infer

export const WrappedChannelGroupRequestRequestSchema = type({
  channel_group: ChannelGroupRequestSchema,
}).describe('Wraps the ChannelGroupRequest request under the channel_group key.')

export type WrappedChannelGroupRequestRequest = typeof WrappedChannelGroupRequestRequestSchema.infer

export const StaticAudienceSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the audience was created.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('A description of the audience.'),
  environment: type('string').describe('The slug of the environment in which the audience exists.'),
  key: type('string').describe('The unique key of the audience.'),
  name: type('string').describe('The name of the audience.'),
  'sha?': type('string | null').describe('The SHA hash of the audience data.'),
  type: type("'static'").describe('The type of audience. Always `static` for static audiences.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the audience was last updated.'),
}).describe('A static audience where members are explicitly added or removed via the API.')

export type StaticAudience = typeof StaticAudienceSchema.infer

export const DynamicAudienceSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the audience was created.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('A description of the audience.'),
  environment: type('string').describe('The slug of the environment in which the audience exists.'),
  key: type('string').describe('The unique key of the audience.'),
  name: type('string').describe('The name of the audience.'),
  segments: type(
    type({
      conditions: type(AudienceConditionSchema)
        .array()
        .describe('A list of conditions within this segment, joined by AND.'),
    }),
  )
    .array()
    .describe(
      'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
    ),
  'sha?': type('string | null').describe('The SHA hash of the audience data.'),
  type: type("'dynamic'").describe('The type of audience. Always `dynamic` for dynamic audiences.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the audience was last updated.'),
}).describe(
  'A dynamic audience where membership is determined by segment conditions evaluated at runtime.',
)

export type DynamicAudience = typeof DynamicAudienceSchema.infer

export const AudienceSchema = type(type(StaticAudienceSchema).and({ type: "'static'" }))
  .or(type(DynamicAudienceSchema).and({ type: "'dynamic'" }))
  .describe(
    'An audience defines a set of users that can be targeted for notifications. Can be either a `StaticAudience` (members explicitly added/removed) or a `DynamicAudience` (members determined by segment conditions).',
  )

export type Audience = typeof AudienceSchema.infer

export const PaginatedAudienceResponseSchema = type({
  entries: type(AudienceSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Audience. Contains a list of entries and page information.')

export type PaginatedAudienceResponse = typeof PaginatedAudienceResponseSchema.infer

export const RequestTemplateQueryParamsSchema = type(
  type('string').describe(
    'A template string that should resolve to a JSON object representing the query params.',
  ),
)
  .or(
    type(
      type({
        key: type('string').describe('The key of the query param.'),
        value: type('string').describe('The value of the query param.'),
      }),
    )
      .array()
      .describe(
        'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
      ),
  )
  .describe(
    'The query params of the request. Can be a template string or a list of key-value pairs.',
  )

export type RequestTemplateQueryParams = typeof RequestTemplateQueryParamsSchema.infer

export const EnvironmentDefaultsPreferenceSetSchema = type(
  type({
    'categories?': type({}).describe(
      'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
    ),
    'channel_types?': type({}).describe(
      'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
    ),
    'channels?': type({}).describe(
      'A map of channel ID to a boolean or an object containing `conditions`.',
    ),
    'commercial_subscribed?': type('boolean')
      .or(type({}))
      .describe(
        'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
      ),
    'workflows?': type({}).describe(
      'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
    ),
  }),
)
  .or('null')
  .describe(
    'A preference set applied to every recipient in the environment unless the recipient overrides it. The `__persistence_strategy__` and `__strategy__` keys are not supported, because defaults are always replaced in full.',
  )

export type EnvironmentDefaultsPreferenceSet = typeof EnvironmentDefaultsPreferenceSetSchema.infer

export const WarehouseSyncRunSchema = type({
  'ended_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run ended.'),
  'error?': type(
    type({
      'message?': type('string').describe('What went wrong.'),
      'stage?': type("'extract' | 'load' | 'apply'").describe('Where the run failed.'),
    }),
  )
    .or('null')
    .describe('Why the run failed.'),
  id: type('string').describe('The ID of the run.'),
  'load_id?': type('string | null').describe(
    "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
  ),
  'records_errored?': type('number.integer | null').describe(
    'How many rows failed before reaching Knock.',
  ),
  'records_processed?': type('number.integer | null').describe(
    'How many changed rows were read from the warehouse.',
  ),
  'rows_applied?': type('number.integer | null').describe('How many rows were applied in Knock.'),
  'rows_failed?': type('number.integer | null').describe('How many rows failed to apply in Knock.'),
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run started.'),
  status: type("'running' | 'completed' | 'completed_with_errors' | 'failed'").describe(
    'The status of the run.',
  ),
  'submitted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run was queued.'),
}).describe(
  'One run of a warehouse sync: reading changed rows from the warehouse, then applying them in Knock.',
)

export type WarehouseSyncRun = typeof WarehouseSyncRunSchema.infer

export const CloneGoalRequestSchema = type({
  environment: type('string').describe('The destination environment slug.'),
  key: type('string').describe('The key for the cloned goal.'),
  name: type('string').describe('The name for the cloned goal.'),
}).describe('The destination key, name, and environment for the cloned goal.')

export type CloneGoalRequest = typeof CloneGoalRequestSchema.infer

export const WrappedCloneGoalRequestRequestSchema = type({
  clone: CloneGoalRequestSchema,
}).describe('Wraps the CloneGoalRequest request under the clone key.')

export type WrappedCloneGoalRequestRequest = typeof WrappedCloneGoalRequestRequestSchema.infer

export const CreateEnvironmentRequestSchema = type({
  'hide_pii_data?': type('boolean').describe(
    'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
  ),
  'label_color?': type('string | null').describe(
    'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
    ),
  'preceding_environment?': type('string | null').describe(
    'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
  ),
}).describe('A request to create an environment.')

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequestSchema.infer

export const WarehouseSyncRequestSchema = type({
  'change_tracking?': WarehouseSyncChangeTrackingSchema,
  'description?': type('string | null').describe(
    'An optional description of the sync. Maximum of 280 characters allowed.',
  ),
  'mappings?': type(WarehouseSyncMappingSchema)
    .array()
    .describe('How columns map to Knock fields.'),
  'name?': type('string').describe(
    'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
  ),
  'primary_key_column?': type('string | null').describe(
    'The column that uniquely identifies each row.',
  ),
  'source?': WarehouseSyncSourceSchema,
  'target?': WarehouseSyncTargetSchema,
  'target_type?': type(
    "'user' | 'tenant' | 'object' | 'static_audience_membership' | 'subscription'",
  ).describe("What each row becomes in Knock. Can't change after creation."),
  'version_id?': type('string.uuid').describe(
    "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
  ),
  'warehouse_key?': type('string').describe(
    "The key of the warehouse the sync reads from. Can't change after creation.",
  ),
}).describe(
  "A warehouse sync payload for upsert or validate. Fields left out keep their current values. `warehouse_key`, `target_type`, and `target` are required to create a sync and can't change after. Change `enabled` and `frequency_minutes` with the settings endpoint.",
)

export type WarehouseSyncRequest = typeof WarehouseSyncRequestSchema.infer

export const WrappedWarehouseSyncRequestResponseSchema = type({
  warehouse_sync: WarehouseSyncRequestSchema,
}).describe('Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.')

export type WrappedWarehouseSyncRequestResponse =
  typeof WrappedWarehouseSyncRequestResponseSchema.infer

export const BroadcastSchema = type({
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the broadcast was archived.'),
  'categories?': type('string[]').describe('A list of categories that the broadcast belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the broadcast was created. (read-only).'),
  'description?': type('string').describe(
    'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe(
    'The slug of the environment in which the broadcast exists. (read-only).',
  ),
  key: type('string').describe(
    'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the broadcast. Must be at maximum 255 characters in length.',
  ),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the broadcast is scheduled to be sent.'),
  'sent_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the broadcast was sent. (read-only).'),
  'settings?': type({
    'is_commercial?': type('boolean').describe(
      'Whether the broadcast is commercial. Defaults to true.',
    ),
    'override_preferences?': type('boolean').describe(
      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
    ),
  }).describe('A map of broadcast settings.'),
  sha: type('string').describe('The SHA hash of the workflow data. (read-only).'),
  status: type("'draft' | 'scheduled' | 'sent'").describe(
    'The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.',
  ),
  steps: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(WorkflowWebhookStepSchema).or(WorkflowInAppFeedStepSchema)).or(
                    WorkflowInAppGuideStepSchema,
                  ),
                ).or(WorkflowChatStepSchema),
              ).or(WorkflowSmsStepSchema),
            ).or(WorkflowPushStepSchema),
          ).or(WorkflowEmailStepSchema),
        ).or(WorkflowBranchStepSchema),
      ).or(WorkflowDelayStepSchema),
    )
      .or(WorkflowRandomCohortStepSchema)
      .describe(
        'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
      ),
  )
    .array()
    .describe(
      'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
    ),
  'tags?': type('string[]').describe(
    "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
  ),
  'target_audience_key?': type('string').describe(
    'The key of the audience to target for this broadcast.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the broadcast was last updated. (read-only).'),
  valid: type('boolean').describe(
    'Whether the broadcast and its steps are in a valid state. (read-only).',
  ),
}).describe('A broadcast object.')

export type Broadcast = typeof BroadcastSchema.infer

export const PaginatedBroadcastResponseSchema = type({
  entries: type(BroadcastSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Broadcast. Contains a list of entries and page information.')

export type PaginatedBroadcastResponse = typeof PaginatedBroadcastResponseSchema.infer

export const EmailLayoutSchema = type({
  'branding_overrides?': BrandingOverridesSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the email layout was created.'),
  'environment?': type('string').describe('The environment of the email layout.'),
  'footer_links?': type(
    type({
      text: type('string').describe('The text to display as the link.'),
      url: type('string').describe('The URL to link to.'),
    }),
  )
    .array()
    .describe('A list of one or more items to show in the footer of the email layout.'),
  html_layout: type('string').describe('The complete HTML or MJML content of the email layout.'),
  'is_mjml?': type('boolean').describe(
    'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
  ),
  key: type('string').describe('The unique key for this email layout.'),
  name: type('string').describe('The human-readable name of this email layout.'),
  sha: type('string').describe('The SHA of the email layout.'),
  text_layout: type('string').describe('The complete plaintext content of the email layout.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the email layout was last updated.'),
}).describe('A versioned email layout used within an environment.')

export type EmailLayout = typeof EmailLayoutSchema.infer

export const PaginatedEmailLayoutResponseSchema = type({
  entries: type(EmailLayoutSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of EmailLayout. Contains a list of entries and page information.')

export type PaginatedEmailLayoutResponse = typeof PaginatedEmailLayoutResponseSchema.infer

export const WrappedBroadcastResponseSchema = type({ broadcast: BroadcastSchema }).describe(
  'Wraps the Broadcast response under the `broadcast` key.',
)

export type WrappedBroadcastResponse = typeof WrappedBroadcastResponseSchema.infer

export const RunWorkflowResponseSchema = type({
  workflow_run_id: type('string.uuid').describe('The ID of the workflow run.'),
}).describe('A response to a run workflow request.')

export type RunWorkflowResponse = typeof RunWorkflowResponseSchema.infer

export const ChannelEnvironmentSettingsSchema = type({
  'channel_settings?': type('unknown | null').describe(
    'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
  ),
  id: type('string.uuid').describe('The unique identifier for these environment settings.'),
  is_sandbox: type('boolean').describe(
    'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
  ),
  is_valid: type('boolean').describe(
    'Whether the channel configuration is valid and ready to send messages in this environment.',
  ),
  'provider_settings?': type('unknown | null').describe(
    'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
  ),
}).describe('Environment-specific settings for a channel.')

export type ChannelEnvironmentSettings = typeof ChannelEnvironmentSettingsSchema.infer

export const ChannelSchema = type({
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the channel was deleted.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the channel was created.'),
  'custom_icon_url?': type('string | null').describe(
    'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
  ),
  'description?': type('string | null').describe(
    "Optional description of the channel's purpose or usage.",
  ),
  'environment_settings?': type(type({ '[string]': ChannelEnvironmentSettingsSchema }))
    .or('null')
    .describe(
      "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
    ),
  id: type('string').describe('The unique identifier for the channel.'),
  key: type('string').describe(
    'Unique identifier for the channel within a project (immutable once created).',
  ),
  name: type('string').describe('The human-readable name of the channel.'),
  provider: type('string').describe(
    'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
  ),
  type: type(
    "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http'",
  ).describe('The type of channel, determining what kind of messages it can send.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the channel was last updated.'),
  'visible_in?': type("'workflow' | 'broadcast'")
    .array()
    .describe(
      'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
    ),
}).describe('A configured channel, which is a way to route messages to a provider.')

export type Channel = typeof ChannelSchema.infer

export const ChannelGroupRuleSchema = type({
  'argument?': type('string | null').describe(
    'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
  ),
  channel: ChannelSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the rule was created.'),
  index: type('number.integer').describe('The order index of this rule within the channel group.'),
  'operator?': type(
    type.enumerated(
      'equal_to',
      'not_equal_to',
      'greater_than',
      'less_than',
      'greater_than_or_equal_to',
      'less_than_or_equal_to',
      'contains',
      'not_contains',
      'contains_all',
      'not_contains_all',
      'is_timestamp_before',
      'is_timestamp_on_or_after',
      'is_timestamp_between',
      'is_between',
      'empty',
      'not_empty',
      'exists',
      'not_exists',
      'is_timestamp',
      'is_timestamp_before_now',
      'is_timestamp_on_or_after_now',
      'is_audience_member',
      'is_not_audience_member',
      'is_in_random_cohort',
    ),
  )
    .or('null')
    .describe(
      'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
    ),
  rule_type: type("'if' | 'unless' | 'always'").describe(
    'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the rule was last updated.'),
  'variable?': type('string | null').describe(
    'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
  ),
}).describe('A rule that determines if a channel should be executed as part of a channel group.')

export type ChannelGroupRule = typeof ChannelGroupRuleSchema.infer

export const WrappedAudienceResponseSchema = type({ audience: AudienceSchema }).describe(
  'Wraps the Audience response under the `audience` key.',
)

export type WrappedAudienceResponse = typeof WrappedAudienceResponseSchema.infer

export const ArchiveWebhookResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a webhook.')

export type ArchiveWebhookResponse = typeof ArchiveWebhookResponseSchema.infer

export const CommitSchema = type({
  author: type({
    email: type('string').describe('The email address of the commit author.'),
    'name?': type('string | null').describe('The name of the commit author.'),
  }).describe('The author of the commit.'),
  'commit_message?': type('string').describe('The optional message about the commit.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the commit was created.'),
  environment: type('string').describe('The environment of the commit.'),
  id: type('string.uuid').describe('The unique identifier for the commit.'),
  promote_group_id: type('string.uuid | null').describe(
    'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
  ),
  promoted_from_commit_id: type('string.uuid | null').describe(
    'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
  ),
  resource: type({
    identifier: type('string').describe('The unique identifier for the resource.'),
    'metadata?': type(TranslationCommitResourceMetadataSchema)
      .or('null')
      .describe(
        'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
      ),
    type: type(
      "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
    ).describe('The type of the resource object.'),
  }).describe('The resource object associated with the commit.'),
}).describe('A commit is a change to a resource within an environment, made by an author.')

export type Commit = typeof CommitSchema.infer

export const RevertCommitResponseSchema = type({ commit: CommitSchema }).describe(
  'The response from reverting a commit, with the new commit under `commit`.',
)

export type RevertCommitResponse = typeof RevertCommitResponseSchema.infer

export const PreviewPartialResponseSchema = type({
  'content?': type('string | null').describe(
    'The rendered partial content. Present when result is `success`.',
  ),
  'errors?': type(
    type(
      type({
        'field?': type('string | null').describe(
          'The partial field that caused the error, if available.',
        ),
        message: type('string').describe('A human-readable description of the error.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('A list of errors encountered during rendering. Present when result is `error`.'),
  result: type("'success' | 'error'").describe('The result of the preview.'),
  type: type("'html' | 'text' | 'json' | 'markdown'").describe(
    'The partial type that was rendered.',
  ),
}).describe('A response to a partial preview request.')

export type PreviewPartialResponse = typeof PreviewPartialResponseSchema.infer

export const ItemSchemaPropertySchema = type({
  'description?': type('string | null').describe('The description of the property.'),
  'item_type?': type('string | null').describe(
    'The referenced item type when the property stores an item reference.',
  ),
  key: type('string').describe('The property key.'),
  'preview_text?': type('string | null').describe('The property preview text.'),
  'type?': type('string | null').describe(
    'The primitive or referenced item type for the property.',
  ),
  'visible?': type('boolean').describe(
    'Whether the property is visible in the schema management UI.',
  ),
}).describe('A property definition within an item schema.')

export type ItemSchemaProperty = typeof ItemSchemaPropertySchema.infer

export const ItemSchemaSchema = type({
  'item_id?': type('string | null').describe(
    'The object collection key. Only present for object schemas.',
  ),
  item_type: type("'user' | 'tenant' | 'object'").describe('The item type the schema applies to.'),
  properties: type(ItemSchemaPropertySchema)
    .array()
    .describe('The managed properties for the schema.'),
}).describe('A managed schema configuration for users, tenants, or objects.')

export type ItemSchema = typeof ItemSchemaSchema.infer

export const PaginatedWarehouseSyncRunResponseSchema = type({
  entries: type(WarehouseSyncRunSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe(
  'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
)

export type PaginatedWarehouseSyncRunResponse = typeof PaginatedWarehouseSyncRunResponseSchema.infer

export const BroadcastSendRequestSchema = type({
  'send_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
  ),
}).describe('A request to send or schedule a broadcast.')

export type BroadcastSendRequest = typeof BroadcastSendRequestSchema.infer

export const PaginatedWebhookResponseSchema = type({
  entries: type(WebhookSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Webhook. Contains a list of entries and page information.')

export type PaginatedWebhookResponse = typeof PaginatedWebhookResponseSchema.infer

export const TagSchema = type({
  'color?': type('string | null').describe('An optional hex color for the tag (e.g. #3B82F6).'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the tag was created.'),
  'description?': type('string | null').describe('An optional description of the tag.'),
  name: type('string').describe('The unique name of the tag within a project.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the tag was last updated.'),
}).describe("A named tag in a project's resource-tag catalog.")

export type Tag = typeof TagSchema.infer

export const WarehouseSyncSettingsRequestSchema = type({
  'enabled?': type('boolean').describe('Whether the sync runs on its schedule.'),
  'frequency_minutes?': type('10 | 15 | 60 | 360 | 720 | 1440').describe(
    'How often the sync runs, in minutes.',
  ),
}).describe(
  "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
)

export type WarehouseSyncSettingsRequest = typeof WarehouseSyncSettingsRequestSchema.infer

export const WrappedGuideRequestRequestSchema = type({ guide: GuideRequestSchema }).describe(
  'Wraps the GuideRequest request under the guide key.',
)

export type WrappedGuideRequestRequest = typeof WrappedGuideRequestRequestSchema.infer

export const AuditLogActorSchema = type(
  type({
    email: type('string').describe('The email address of the user.'),
    id: type('string.uuid').describe('The unique identifier for the user.'),
    'name?': type('string | null').describe('The name of the user.'),
  }),
)
  .or('null')
  .describe('The Knock user who performed the action.')

export type AuditLogActor = typeof AuditLogActorSchema.infer

export const BranchSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the branch was created.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the branch was deleted.'),
  'last_commit_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of the most-recent commit in the branch.'),
  slug: type('string').describe('A unique slug for the branch. Cannot exceed 255 characters.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the branch was last updated.'),
}).describe('A branch object.')

export type Branch = typeof BranchSchema.infer

export const BroadcastRequestSchema = type({
  'categories?': type('string[]').describe('A list of categories that the broadcast belongs to.'),
  'description?': type('string').describe(
    'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
  ),
  name: type('string').describe(
    'A name for the broadcast. Must be at maximum 255 characters in length.',
  ),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the broadcast is scheduled to be sent.'),
  'settings?': type({
    'is_commercial?': type('boolean').describe(
      'Whether the broadcast is commercial. Defaults to true.',
    ),
    'override_preferences?': type('boolean').describe(
      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
    ),
  }).describe('A map of broadcast settings.'),
  steps: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(WorkflowWebhookStepSchema).or(WorkflowInAppFeedStepSchema)).or(
                    WorkflowInAppGuideStepSchema,
                  ),
                ).or(WorkflowChatStepSchema),
              ).or(WorkflowSmsStepSchema),
            ).or(WorkflowPushStepSchema),
          ).or(WorkflowEmailStepSchema),
        ).or(WorkflowBranchStepSchema),
      ).or(WorkflowDelayStepSchema),
    )
      .or(WorkflowRandomCohortStepSchema)
      .describe(
        'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
      ),
  )
    .array()
    .describe(
      'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
    ),
  'tags?': type('string[]').describe(
    "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
  ),
  'target_audience_key?': type('string').describe(
    'The key of the audience to target for this broadcast.',
  ),
}).describe('A broadcast request for upserting a broadcast.')

export type BroadcastRequest = typeof BroadcastRequestSchema.infer

export const WrappedBroadcastRequestRequestSchema = type({
  broadcast: BroadcastRequestSchema,
}).describe('Wraps the BroadcastRequest request under the broadcast key.')

export type WrappedBroadcastRequestRequest = typeof WrappedBroadcastRequestRequestSchema.infer

export const SourceProviderResponseSchema = type({
  'default_action_mappings?': type(
    type({
      action_parameters: type('unknown').describe('Action-specific data paths and options.'),
      action_type: type(
        "'workflows_trigger' | 'users_identify' | 'users_delete' | 'objects_set' | 'objects_delete' | 'objects_subscribe' | 'objects_unsubscribe' | 'tenants_set' | 'tenants_delete' | 'audiences_add_member' | 'audiences_remove_member'",
      ).describe('The action performed when the mapping matches a source event.'),
      event_type: type('string').describe('Event type to match.'),
    }),
  )
    .array()
    .describe(
      'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
    ),
  default_settings: type({
    enforce_verification: type('boolean').describe(
      'Whether the source should enforce webhook verification.',
    ),
    event_type_path: type('string').describe('Path to find the event type from the data.'),
    'idempotency_key_path?': type('string | null').describe(
      'Path to find the idempotency key from the data.',
    ),
    'preprocessing_script?': type(
      type({
        language: type("'javascript'").describe('Script language.'),
        source: type('string').describe('Verification script source code.'),
      }),
    )
      .or('null')
      .describe(
        'Verification script source code. Only present when `include` contains `preprocessing_script`.',
      ),
    'timestamp_path?': type('string | null').describe('Path to find the timestamp from the data.'),
  }).describe('Default source settings for this provider.'),
  'example_payloads?': type(
    type({
      '[string]': type(
        type({
          'body?': type('unknown | null').describe('Example payload body.'),
          'headers?': type('unknown | null').describe('Example payload headers.'),
        }),
      ).array(),
    }).describe('Example payloads keyed by event type.'),
  )
    .or('null')
    .describe(
      'Example payloads keyed by event type. Only present when `include` contains `example_payloads`.',
    ),
  key: type('string').describe('Provider key.'),
  provider: type({
    'branding?': type(
      type({
        'colors?': type(
          type({
            primary: type('string').describe('Primary brand color.'),
            secondary: type('string').describe('Secondary brand color.'),
          }),
        ).or('null'),
        icon_image: type('string').describe('Provider icon image URL or path.'),
        wordmark_images: type({
          dark: type('string').describe('Wordmark image URL or path for dark backgrounds.'),
          light: type('string').describe('Wordmark image URL or path for light backgrounds.'),
        }),
      }),
    )
      .or('null')
      .describe('Provider branding assets. Only present when `include` contains `branding`.'),
    categories: type(
      "'Billing' | 'Infrastructure' | 'Analytics' | 'CRM' | 'Ecommerce' | 'Communications' | 'Identity'",
    )
      .array()
      .describe('Provider categories for filtering and grouping.'),
    description: type('string').describe('Provider display description.'),
    'knock_tutorial_url?': type('string | null').describe(
      'Knock tutorial URL for setting up the provider.',
    ),
    name: type('string').describe('Provider display name.'),
    'webhook_config_deep_link?': type('string | null').describe(
      'Provider webhook configuration URL.',
    ),
    webhook_docs_url: type('string').describe('Provider webhook documentation URL.'),
    website_url: type('string | null').describe('Provider website URL.'),
  }).describe('Provider display metadata.'),
  'static_fields?': type('unknown').describe(
    'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
  ),
  version: type('string').describe('Provider version.'),
}).describe('A source provider available for creating sources.')

export type SourceProviderResponse = typeof SourceProviderResponseSchema.infer

export const RequestTemplateHeadersArraySchema = type(
  type({
    key: type('string').describe('The key of the header.'),
    value: type('string').describe('The value of the header.'),
  }),
)
  .array()
  .describe(
    'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
  )

export type RequestTemplateHeadersArray = typeof RequestTemplateHeadersArraySchema.infer

export const PaginatedTranslationResponseSchema = type({
  entries: type(TranslationSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Translation. Contains a list of entries and page information.')

export type PaginatedTranslationResponse = typeof PaginatedTranslationResponseSchema.infer

export const PaginatedBranchResponseSchema = type({
  entries: type(BranchSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Branch. Contains a list of entries and page information.')

export type PaginatedBranchResponse = typeof PaginatedBranchResponseSchema.infer

export const SourceRehearseRequestSchema = type({
  payload: type('unknown').describe(
    "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
  ),
}).describe('Request body for rehearsing a source event.')

export type SourceRehearseRequest = typeof SourceRehearseRequestSchema.infer

export const PreferenceCenterRequestSchema = type({
  config: type({}).describe('The preference center configuration document.'),
  'enabled?': type('boolean').describe('Whether the preference center is enabled for recipients.'),
}).describe('A preference center configuration payload.')

export type PreferenceCenterRequest = typeof PreferenceCenterRequestSchema.infer

export const SourceRequestSchema = type({
  'custom_image_url?': type('string | null').describe(
    'An optional URL for a custom image representing the source.',
  ),
  'description?': type('string | null').describe('An optional description of the source.'),
  'environment_settings?': type({
    '[string]': type({
      'mappings?': type(
        type({
          'action_parameters?': type('unknown | null').describe(
            'The action-specific parameters for the mapping.',
          ),
          action_type: type(
            "'workflows_trigger' | 'users_identify' | 'users_delete' | 'objects_set' | 'objects_delete' | 'objects_subscribe' | 'objects_unsubscribe' | 'tenants_set' | 'tenants_delete' | 'audiences_add_member' | 'audiences_remove_member'",
          ).describe('The action that is performed when this mapping matches a source event.'),
          'active?': type('boolean').describe(
            'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
          ),
          event_type: type('string').describe('The decoded event type that triggers the action.'),
          'is_deleted?': type('boolean').describe(
            'Whether to delete the mapping. Workflow trigger mappings must be marked deleted before they can be removed.',
          ),
        }).describe('An action mapping to configure for a source event.'),
      )
        .array()
        .describe('Event action mappings to configure for this source in the environment.'),
      'settings?': type({
        'enforce_verification?': 'boolean',
        'event_type_path?': 'string | null',
        'idempotency_key_path?': 'string | null',
        'preprocess_script?': type(SourcePreprocessScriptSchema)
          .or('null')
          .describe('The preprocess script to configure for this source environment.'),
        'timestamp_path?': 'string | null',
        '+': 'delete',
      }).describe('Writable source settings for this environment.'),
    }).describe('Environment-specific source settings to configure.'),
  }).describe('Per-environment settings keyed by environment slug.'),
  name: type('string').describe('The human-readable name of the source.'),
  'preconfigured_provider?': type('string').describe(
    'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
  ),
}).describe('A source request for setting a source and its environment-specific configuration.')

export type SourceRequest = typeof SourceRequestSchema.infer

export const WrappedSourceRequestRequestSchema = type({ source: SourceRequestSchema }).describe(
  'Wraps the SourceRequest request under the source key.',
)

export type WrappedSourceRequestRequest = typeof WrappedSourceRequestRequestSchema.infer

export const WrappedAudienceRequestRequestSchema = type({
  audience: AudienceRequestSchema,
}).describe('Wraps the AudienceRequest request under the audience key.')

export type WrappedAudienceRequestRequest = typeof WrappedAudienceRequestRequestSchema.infer

export const BroadcastRunResponseSchema = type({
  broadcast_run_id: type('string.uuid').describe('The ID of the broadcast run.'),
  request_id: type('string').describe('The ID of the run request.'),
  '+': 'reject',
}).describe('A response to a broadcast run request.')

export type BroadcastRunResponse = typeof BroadcastRunResponseSchema.infer

export const GuideActivationParamsSchema = type(
  type({
    status: type('boolean').describe('Whether to activate or deactivate the guide.'),
  }).describe('A request to activate or deactivate a guide.'),
)
  .or(
    type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
      ),
    }).describe(
      'A request to schedule the activation of a guide. At least one of from or until must be provided.',
    ),
  )
  .describe('A request to activate or schedule the activation of a guide.')

export type GuideActivationParams = typeof GuideActivationParamsSchema.infer

export const PromoteGroupSchema = type({
  'actor?': type(type({ 'email?': 'string', 'name?': 'string | null' }))
    .or('null')
    .describe('The user who performed the promote.'),
  commit_count: type('number.integer').describe(
    'The number of commits copied into the destination environment.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the promote happened.'),
  id: type('string.uuid').describe('The unique identifier for the promote group.'),
  source: type('string').describe(
    'The slug of the environment or branch the commits were promoted from.',
  ),
  source_type: type("'environment' | 'branch'").describe(
    'Whether the source is an environment or a branch.',
  ),
  to_environment: type('string').describe(
    'The slug of the environment the commits were promoted to.',
  ),
}).describe(
  "A summary of a promote. Every commit copied into the destination environment by the same promote shares the group's ID, which you can use to list them with the `promote_group_id` filter on the list commits endpoint.",
)

export type PromoteGroup = typeof PromoteGroupSchema.infer

export const PreviewPartialRequestSchema = type({
  'data?': type('unknown').describe(
    'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
  ),
  'layout?': type(
    type({ 'key?': type('string | null').describe('The key of an existing email layout to use.') }),
  )
    .or('null')
    .describe(
      'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
    ),
  partial: PartialRequestSchema,
}).describe(
  'A request to preview a partial, without requiring a partial to be persisted within Knock.',
)

export type PreviewPartialRequest = typeof PreviewPartialRequestSchema.infer

export const WorkflowRequestSchema = type({
  'categories?': type('string[]').describe(
    'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
  ),
  'conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    ),
  'description?': type('string').describe(
    'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
  ),
  'exit_criteria?': ExitCriteriaSchema,
  name: type('string').describe(
    'A name for the workflow. Must be at maximum 255 characters in length.',
  ),
  'settings?': type({
    'is_commercial?': type('boolean').describe(
      'Whether the workflow is commercial. Defaults to false.',
    ),
    'override_preferences?': type('boolean').describe(
      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
    ),
  }).describe('A map of workflow settings.'),
  steps: type(WorkflowStepSchema)
    .array()
    .describe('A list of workflow step objects in the workflow.'),
  'tags?': type('string[]').describe(
    'Use tags to organize resources internally within your account. For example, by team or product area.',
  ),
  'trigger_data_json_schema?': type('unknown').describe(
    "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
  ),
  'trigger_events?': type(WorkflowTriggerEventsSchema)
    .array()
    .describe(
      'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    ),
  'trigger_frequency?': type(
    "'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant'",
  ).describe(
    'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
  ),
}).describe('A workflow request for upserting a workflow.')

export type WorkflowRequest = typeof WorkflowRequestSchema.infer

export const WrappedWorkflowRequestRequestSchema = type({
  workflow: WorkflowRequestSchema,
}).describe('Wraps the WorkflowRequest request under the workflow key.')

export type WrappedWorkflowRequestRequest = typeof WrappedWorkflowRequestRequestSchema.infer

export const ArchiveReusableRequestResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a reusable request.')

export type ArchiveReusableRequestResponse = typeof ArchiveReusableRequestResponseSchema.infer

export const TagRequestSchema = type({
  'color?': type('string | null').describe('An optional hex color for the tag (e.g. #3B82F6).'),
  'description?': type('string | null').describe('An optional description of the tag.'),
}).describe(
  'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
)

export type TagRequest = typeof TagRequestSchema.infer

export const SourceLogActionSchema = type({
  'action_parameters?': type('unknown | null').describe(
    'The configured mapping parameters used to derive the action payload.',
  ),
  'action_payload?': type('unknown | null').describe(
    'The parsed values generated from the mapping parameters for this action.',
  ),
  'action_result?': type('unknown | null').describe('The result returned by the action.'),
  'action_status?': type('string | null').describe('The status of the action.'),
  'action_type?': type('string').describe('The type of action that was executed.'),
  id: type('string').describe('The action log ID.'),
  'inserted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the action log was created.'),
}).describe('An action executed after receiving a source event.')

export type SourceLogAction = typeof SourceLogActionSchema.infer

export const SourceLogSchema = type({
  'actions?': type(SourceLogActionSchema)
    .array()
    .describe(
      'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
    ),
  'data?': type('unknown | null').describe(
    'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
  ),
  event: type('string').describe('The decoded source event name.'),
  id: type('string').describe('The source log ID.'),
  'inserted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the source log was created.'),
  'preprocess_output?': type('unknown | null').describe(
    'The output returned by the preprocess script.',
  ),
  'source?': type('string | null').describe(
    'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
  ),
  'verification_status?': type('string | null').describe(
    'The verification status for the received event.',
  ),
}).describe('A log entry for an event received by a source.')

export type SourceLog = typeof SourceLogSchema.infer

export const WrappedWarehouseSyncResponseSchema = type({
  warehouse_sync: WarehouseSyncSchema,
}).describe('Wraps the WarehouseSync response under the `warehouse_sync` key.')

export type WrappedWarehouseSyncResponse = typeof WrappedWarehouseSyncResponseSchema.infer

export const ArchiveAssetResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving an asset.')

export type ArchiveAssetResponse = typeof ArchiveAssetResponseSchema.infer

export const HeadlessAccountClaimRequestSchema = type({
  email: type('string.email').describe(
    'The email of the person who will own the account. Only they can finish the claim.',
  ),
}).describe('The person an agent wants to hand a headless account to.')

export type HeadlessAccountClaimRequest = typeof HeadlessAccountClaimRequestSchema.infer

export const AssetCreateRequestSchema = type({
  filename: type('string').describe('The display name for this asset.'),
  key: type('string').describe(
    'The storage key from the upload request. The file must already be uploaded.',
  ),
}).describe('Records a library asset for a key returned by an upload request.')

export type AssetCreateRequest = typeof AssetCreateRequestSchema.infer

export const RequestTemplateQueryParamsArraySchema = type(
  type({
    key: type('string').describe('The key of the query param.'),
    value: type('string').describe('The value of the query param.'),
  }),
)
  .array()
  .describe(
    'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
  )

export type RequestTemplateQueryParamsArray = typeof RequestTemplateQueryParamsArraySchema.infer

export const SourceStatusResponseSchema = type({
  events_count: type('number.integer').describe(
    'The number of source events received in the last 30 days.',
  ),
  last_event_received: type('string | null').describe(
    'The timestamp of the most recently received source event.',
  ),
  mappings_count: type('number.integer').describe(
    'The total number of event action mappings for the source environment.',
  ),
  mappings_requiring_commit: type(
    type({
      action_type: type("'workflows_trigger'").describe(
        'The action that is performed when this mapping matches a source event.',
      ),
      active: type('boolean').describe(
        'Whether the mapping is active. Inactive mappings are skipped during execution.',
      ),
      event_type: type('string').describe('The decoded event type that triggers the action.'),
      is_deleted: type('boolean').describe('Whether the mapping is pending deletion.'),
      resource_key: type('string').describe(
        'The key of the workflow resource referenced by the mapping.',
      ),
      status: type("'deleted' | 'updated'").describe(
        'Whether the mapping is pending deletion or update.',
      ),
    }),
  )
    .array()
    .describe(
      'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
    ),
}).describe('Status information for a source in an environment.')

export type SourceStatusResponse = typeof SourceStatusResponseSchema.infer

export const WrappedFeedbackResponseSchema = type({ feedback: FeedbackSchema }).describe(
  'Wraps the Feedback response under the `feedback` key.',
)

export type WrappedFeedbackResponse = typeof WrappedFeedbackResponseSchema.infer

export const PreferenceCategorySchema = type({
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the preference category was archived.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the preference category was created.'),
  name: type('string').describe('The unique name of the preference category within a project.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the preference category was last updated.'),
}).describe("A named preference category in a project's catalog.")

export type PreferenceCategory = typeof PreferenceCategorySchema.infer

export const CommitAuthorSchema = type({
  email: type('string').describe('The email address of the commit author.'),
  'name?': type('string | null').describe('The name of the commit author.'),
}).describe('The author of the commit.')

export type CommitAuthor = typeof CommitAuthorSchema.infer

export const WrappedWebhookResponseSchema = type({ webhook: WebhookSchema }).describe(
  'Wraps the Webhook response under the `webhook` key.',
)

export type WrappedWebhookResponse = typeof WrappedWebhookResponseSchema.infer

export const RunWorkflowRequestSchema = type({
  'actor?': type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
    .or('unknown | null')
    .describe('The actor to reference in the the workflow run.'),
  'cancellation_key?': type('string | null').describe('A key to cancel the workflow run.'),
  'data?': type('unknown').describe(
    "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
  ),
  recipients: type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
    .array()
    .describe(
      'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
    ),
  'step_id?': type('string.uuid | null').describe(
    'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
  ),
  'tenant?': type('string').describe(
    'The tenant to associate the workflow run with. Must not contain whitespace.',
  ),
}).describe('A request to run (test) a workflow.')

export type RunWorkflowRequest = typeof RunWorkflowRequestSchema.infer

export const ListGoalAttachmentsResponseSchema = type({
  attachments: type(GoalResourceAttachmentSchema)
    .array()
    .describe("The goal's attachments in the environment."),
}).describe("The goal's attachments in the environment.")

export type ListGoalAttachmentsResponse = typeof ListGoalAttachmentsResponseSchema.infer

export const ReusableRequestRequestSchema = type({
  'conditions?': type(type(ConditionGroupSchema).or('unknown | null'))
    .or('null')
    .describe('Conditions that must be met before the request runs.'),
  'description?': type('string | null').describe('An internal note about the reusable request.'),
  'name?': type('string | null').describe('A name for the reusable request.'),
  settings: ReusableRequestSettingsSchema,
  type: type("'http_fetch'").describe('The reusable request type. Only http_fetch is supported.'),
}).describe('A reusable request object with attributes to update or create a reusable request.')

export type ReusableRequestRequest = typeof ReusableRequestRequestSchema.infer

export const MessageTypeSchema = type({
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the message type was deleted.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the message type was created.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the message type was deleted.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe('The environment of the message type.'),
  'icon_name?': type('string').describe('The icon name of the message type.'),
  key: type('string').describe(
    'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the message type. Must be at maximum 255 characters in length.',
  ),
  owner: type("'system' | 'user'").describe('The owner of the message type.'),
  preview: type('string').describe('An HTML/liquid template for the message type preview.'),
  semver: type('string').describe('The semantic version of the message type.'),
  sha: type('string').describe('The SHA hash of the message type.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the message type was last updated.'),
  valid: type('boolean').describe('Whether the message type is valid.'),
  variants: type(MessageTypeVariantSchema).array().describe('The variants of the message type.'),
}).describe(
  'A message type is a schema for a message that maps to a UI component or element within your application.',
)

export type MessageType = typeof MessageTypeSchema.infer

export const FeedbackRequestSchema = type({
  'context?': type(
    type({
      'actual?': type('string | null').describe('What happened, including any error text.'),
      'expected?': type('string | null').describe('What you expected to happen.'),
      'impact?': type('string | null').describe('The time spent, retries, or workarounds used.'),
      'model?': type('string | null').describe('The name of the model used for the task.'),
      'product?': type('string | null').describe(
        'The Knock product involved, such as workflows or guides.',
      ),
      'task?': type('string | null').describe('What you were trying to do.'),
      'tool?': type('string | null').describe('The tool, command, or endpoint affected.'),
      'type?': type('string | null').describe('A category such as bug, friction, or feature.'),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe(
      'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
    ),
  message: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('Your feedback. Must contain non-whitespace text.'),
}).describe(
  'Feedback about Knock. Do not include credentials, secrets, personally identifiable information, or full conversations.',
)

export type FeedbackRequest = typeof FeedbackRequestSchema.infer

export const BillingCreditBlockSchema = type({
  currency: type('string').describe(
    'The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.',
  ),
  effective_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the block becomes effective.'),
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the block expires.'),
  id: type('string').describe('The Orb credit block id.'),
  name: type('string').describe('The display name for the credit currency.'),
  quantity: type('number').describe("The block's original allocation."),
  remaining: type('number').describe("The block's remaining balance."),
  status: type("'active' | 'depleted' | 'scheduled'").describe(
    'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
  ),
}).describe('An unexpired Orb credit block, including scheduled and depleted allotments.')

export type BillingCreditBlock = typeof BillingCreditBlockSchema.infer

export const BillingUsageRecordSchema = type({
  amount: type('string').describe(
    'The billed dollar amount for this metric after credits and adjustments.',
  ),
  credits_applied: type('number.integer').describe(
    'Prepaid credits applied to this metric during the current service period.',
  ),
  metric_id: type('string').describe('The Orb billable metric id.'),
  name: type('string').describe('The Orb billable metric name.'),
  pricing_currency: type('string | null').describe(
    'The Orb price currency for this line item, used to correlate usage with credit blocks.',
  ),
  quantity: type('number.integer').describe(
    'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
  ),
  quantity_type: type("'usage' | 'credits'").describe(
    'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
  ),
}).describe('Usage for a single Orb billable metric on the current draft invoice.')

export type BillingUsageRecord = typeof BillingUsageRecordSchema.infer

export const BillingSummarySchema = type({
  amount_due: type('string').describe('The amount due on the draft invoice, as a decimal string.'),
  credits: type(BillingCreditBlockSchema)
    .array()
    .describe(
      'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
    ),
  currency: type('string | null').describe('The invoice currency code, such as USD.'),
  invoice_id: type('string | null').describe('The Orb draft invoice id, if present.'),
  period_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end of the current usage period, hoisted from the first usage line item.'),
  period_start: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start of the current usage period, hoisted from the first usage line item.'),
  plan: type({
    display_name: type('string').describe('The human-readable plan name.'),
    id: type('string').describe('The unique identifier of the plan.'),
    type: type("'free' | 'starter' | 'growth' | 'enterprise'").describe('The plan type.'),
  }).describe('The Knock plan currently assigned to the account.'),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the draft invoice is scheduled to be issued.'),
  usage: type(BillingUsageRecordSchema)
    .array()
    .describe('Per-metric usage line items from the draft invoice.'),
}).describe(
  'A snapshot of the current draft Orb invoice for the account, including plan, per-metric usage, and remaining credit blocks.',
)

export type BillingSummary = typeof BillingSummarySchema.infer

export const PreviewTemplateResponseSchema = type({
  content_type: type("'email' | 'in_app_feed' | 'push' | 'chat' | 'sms'").describe(
    'The content type of the preview.',
  ),
  'errors?': type(
    type(
      type({
        'field?': type('string | null').describe(
          'The template field that caused the error, if available.',
        ),
        'line?': type('number.integer | null').describe(
          'The line number where the error occurred, if available.',
        ),
        message: type('string').describe('A human-readable description of the error.'),
      }).describe('A rendering error with optional location information.'),
    ).array(),
  )
    .or('null')
    .describe('A list of errors encountered during rendering. Present when result is "error".'),
  result: type("'success' | 'error'").describe('The result of the preview.'),
  'template?': type(
    type(type(type(EmailTemplateSchema).or(InAppFeedTemplateSchema)).or(PushTemplateSchema)).or(
      ChatTemplateSchema,
    ),
  )
    .or(SmsTemplateSchema)
    .describe('The rendered template, ready to be previewed.'),
}).describe('A response to a template preview request.')

export type PreviewTemplateResponse = typeof PreviewTemplateResponseSchema.infer

export const SourceLogsResponseSchema = type({
  entries: type(SourceLogSchema)
    .array()
    .describe('The source logs for the requested source and environment.'),
  page_info: PageInfoSchema,
}).describe(
  'A paginated list of source logs. Include `actions` in the `include` query parameter to return action details for each log.',
)

export type SourceLogsResponse = typeof SourceLogsResponseSchema.infer

export const SourceRehearseResponseSchema = type({
  action_logs_count: type('number.integer').describe(
    'The total number of action logs produced by the rehearsal.',
  ),
  'errors?': type(type(type({ field: 'string', message: 'string' })).array())
    .or('null')
    .describe('Errors returned while rehearsing the source event.'),
  failed_action_logs_count: type('number.integer').describe(
    'The number of failed action logs produced by the rehearsal.',
  ),
  log_id: type('string | null').describe(
    'The ID of the source event log created by the rehearsal.',
  ),
  status: type("'ok' | 'error'").describe('Whether the rehearsal completed without action errors.'),
  successful_action_logs_count: type('number.integer').describe(
    'The number of successful action logs produced by the rehearsal.',
  ),
}).describe('The result of a simulated source event rehearsal.')

export type SourceRehearseResponse = typeof SourceRehearseResponseSchema.infer

export const GuideBooleanActivationParamsSchema = type({
  status: type('boolean').describe('Whether to activate or deactivate the guide.'),
}).describe('A request to activate or deactivate a guide.')

export type GuideBooleanActivationParams = typeof GuideBooleanActivationParamsSchema.infer

export const ChannelGroupSchema = type({
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the channel group was archived (soft deleted).'),
  channel_rules: type(ChannelGroupRuleSchema)
    .array()
    .describe('Rules for determining which channels should be used.'),
  channel_type: type(
    "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http'",
  ).describe('The type of channels contained in this group.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the channel group was created.'),
  key: type('string').describe('Unique identifier for the channel group within a project.'),
  name: type('string').describe('The human-readable name of the channel group.'),
  operator: type("'any' | 'all'").describe(
    "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
  ),
  source: type("'system' | 'user'").describe(
    'Whether this channel group was created by the system or a user.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the channel group was last updated.'),
  'visible_in?': type("'workflow' | 'broadcast'")
    .array()
    .describe(
      'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
    ),
}).describe('A group of channels with rules for when they are applicable.')

export type ChannelGroup = typeof ChannelGroupSchema.infer

export const WrappedChannelGroupResponseSchema = type({
  channel_group: ChannelGroupSchema,
}).describe('Wraps the ChannelGroup response under the `channel_group` key.')

export type WrappedChannelGroupResponse = typeof WrappedChannelGroupResponseSchema.infer

export const PaginatedWarehouseSyncResponseSchema = type({
  entries: type(WarehouseSyncSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of WarehouseSync. Contains a list of entries and page information.')

export type PaginatedWarehouseSyncResponse = typeof PaginatedWarehouseSyncResponseSchema.infer

export const WrappedGoalResourceAttachmentResponseSchema = type({
  attachment: GoalResourceAttachmentSchema,
}).describe('Wraps the GoalResourceAttachment response under the `attachment` key.')

export type WrappedGoalResourceAttachmentResponse =
  typeof WrappedGoalResourceAttachmentResponseSchema.infer

export const WrappedEmailLayoutResponseSchema = type({ email_layout: EmailLayoutSchema }).describe(
  'Wraps the EmailLayout response under the `email_layout` key.',
)

export type WrappedEmailLayoutResponse = typeof WrappedEmailLayoutResponseSchema.infer

export const UpdateEnvironmentRequestSchema = type({
  'hide_pii_data?': type('boolean').describe(
    'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
  ),
  'label_color?': type('string').describe(
    'A 3- or 6-digit hex color code for the environment label in the dashboard.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
    ),
}).describe(
  'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
)

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequestSchema.infer

export const SourceEventSchema = type({
  event: type('string').describe('The decoded event name.'),
  last_received_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when this event was last received.'),
}).describe('A known unique event received by a source.')

export type SourceEvent = typeof SourceEventSchema.infer

export const SourceEventsResponseSchema = type({
  entries: type(SourceEventSchema)
    .array()
    .describe('The known unique events for the requested source and environment.'),
}).describe('A list of known unique source events.')

export type SourceEventsResponse = typeof SourceEventsResponseSchema.infer

export const WrappedPartialRequestRequestSchema = type({ partial: PartialRequestSchema }).describe(
  'Wraps the PartialRequest request under the partial key.',
)

export type WrappedPartialRequestRequest = typeof WrappedPartialRequestRequestSchema.infer

export const WrappedGoalResponseSchema = type({ goal: GoalSchema }).describe(
  'Wraps the Goal response under the `goal` key.',
)

export type WrappedGoalResponse = typeof WrappedGoalResponseSchema.infer

export const HeadlessAccountSchema = type({
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the account and its token are deleted unless a person claims the account first.',
  ),
  status: type("'provisioning'").describe(
    'The account is still being set up. Poll the status endpoint.',
  ),
  token: type('string').describe(
    'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
  ),
}).describe(
  'A headless account an agent created, with the service token the agent uses to work in it.',
)

export type HeadlessAccount = typeof HeadlessAccountSchema.infer

export const ArchiveWorkflowResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
  workflow: WorkflowSchema,
}).describe('The response from archiving a workflow.')

export type ArchiveWorkflowResponse = typeof ArchiveWorkflowResponseSchema.infer

export const ObjectRecipientReferenceSchema = type({
  collection: type('string').describe('The collection of the object.'),
  id: type('string').describe('The ID of the object.'),
}).describe('An object reference.')

export type ObjectRecipientReference = typeof ObjectRecipientReferenceSchema.infer

export const EnvironmentDefaultsSchema = type({
  created_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of when the defaults were first set. Null when no defaults have been set.',
    ),
  preference_set: EnvironmentDefaultsPreferenceSetSchema,
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
    ),
}).describe('The default settings for an environment.')

export type EnvironmentDefaults = typeof EnvironmentDefaultsSchema.infer

export const PreviewTemplateRequestSchema = type({
  'actor?': type(RecipientReferenceSchema)
    .or('unknown | null')
    .describe('The actor to reference in the preview.'),
  channel_type: type("'email' | 'sms' | 'push' | 'chat' | 'in_app_feed'").describe(
    'The channel type of the template to preview.',
  ),
  'data?': type('unknown').describe('The data to pass to the template for rendering.'),
  'layout?': type(
    type({
      'html_content?': type('string | null').describe(
        'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
      ),
      'key?': type('string | null').describe('The key of an existing email layout to use.'),
      'text_content?': type('string | null').describe('Inline text content for the layout.'),
    }),
  )
    .or('null')
    .describe(
      'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
    ),
  recipient: RecipientReferenceSchema,
  template: type(
    type(type(type(EmailTemplateSchema).or(SmsTemplateSchema)).or(PushTemplateSchema)).or(
      ChatTemplateSchema,
    ),
  )
    .or(InAppFeedTemplateSchema)
    .describe('The template content to preview. Structure depends on channel_type.'),
  'tenant?': type('string | null').describe(
    'The tenant to associate with the preview. Must not contain whitespace.',
  ),
  'workflow?': type(
    type({
      'categories?': type('string[] | null').describe('Workflow categories.'),
      'commercial?': type('boolean | null').describe(
        'Whether the workflow is marked as commercial messaging.',
      ),
      key: type('string').describe('The workflow key.'),
      'override_preferences?': type('boolean | null').describe(
        'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
      ),
    }),
  )
    .or('null')
    .describe(
      'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
    ),
}).describe(
  'A request to preview a template, without requiring a template to be persisted within Knock.',
)

export type PreviewTemplateRequest = typeof PreviewTemplateRequestSchema.infer

export const UserRecipientReferenceSchema = type('string').describe('A user ID.')

export type UserRecipientReference = typeof UserRecipientReferenceSchema.infer

export const ArchiveGuideResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a guide.')

export type ArchiveGuideResponse = typeof ArchiveGuideResponseSchema.infer

export const BroadcastRunRequestSchema = type({
  recipient: type({ id: type('string').describe('The ID of the user.'), '+': 'reject' }).describe(
    'The user to run the broadcast for.',
  ),
  'settings?': type({
    'sandbox_mode?': type('boolean').describe(
      "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
    ),
    'skip_delay?': type('boolean').describe('Whether to skip delay steps during the run.'),
    '+': 'reject',
  }).describe('Settings that control how the broadcast run executes.'),
  'step_id?': type('string.uuid | null').describe(
    'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
  ),
  'tenant?': type('string | null').describe(
    'The tenant to associate the broadcast run with. Must not contain whitespace.',
  ),
  '+': 'reject',
}).describe('A request to run a broadcast for a recipient.')

export type BroadcastRunRequest = typeof BroadcastRunRequestSchema.infer

export const GoalRequestSchema = type({
  condition: GoalConditionSchema,
  'description?': type('string | null').describe(
    'An optional description for the goal. Maximum of 280 characters allowed.',
  ),
  name: type('string').describe(
    'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  ),
}).describe('A goal payload for upsert or validate.')

export type GoalRequest = typeof GoalRequestSchema.infer

export const WrappedGoalRequestRequestSchema = type({ goal: GoalRequestSchema }).describe(
  'Wraps the GoalRequest request under the goal key.',
)

export type WrappedGoalRequestRequest = typeof WrappedGoalRequestRequestSchema.infer

export const ArchiveGoalResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a goal.')

export type ArchiveGoalResponse = typeof ArchiveGoalResponseSchema.infer

export const PartialSchema = type({
  content: type('string').describe('The partial content.'),
  'description?': type('string').describe(
    'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
  ),
  'environment?': type('string').describe(
    'The slug of the environment in which the partial exists.',
  ),
  'icon_name?': type('string').describe('The name of the icon to be used in the visual editor.'),
  'input_schema?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(MessageTypeBooleanFieldSchema).or(MessageTypeButtonFieldSchema),
                        ).or(MessageTypeColorFieldSchema),
                      ).or(MessageTypeImageFieldSchema),
                    ).or(MessageTypeJsonFieldSchema),
                  ).or(MessageTypeListFieldSchema),
                ).or(MessageTypeMarkdownFieldSchema),
              ).or(MessageTypeMultiSelectFieldSchema),
            ).or(MessageTypeNumberFieldSchema),
          ).or(MessageTypeSelectFieldSchema),
        ).or(MessageTypeTextFieldSchema),
      ).or(MessageTypeTextareaFieldSchema),
    ).or(MessageTypeUrlFieldSchema),
  )
    .array()
    .describe('The field types available for the partial.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the partial was created.'),
  key: type('string').describe(
    'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the partial. Must be at maximum 255 characters in length.',
  ),
  type: type("'html' | 'text' | 'json' | 'markdown'").describe(
    "The partial type. One of 'html', 'json', 'markdown', 'text'.",
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the partial was last updated.'),
  valid: type('boolean').describe('Whether the partial and its content are in a valid state.'),
  'visual_block_enabled?': type('boolean').describe(
    'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
  ),
}).describe('A partial is a reusable piece of content that can be used in a template.')

export type Partial = typeof PartialSchema.infer

export const WrappedPartialResponseSchema = type({ partial: PartialSchema }).describe(
  'Wraps the Partial response under the `partial` key.',
)

export type WrappedPartialResponse = typeof WrappedPartialResponseSchema.infer

export const WrappedTagRequestRequestSchema = type({ tag: TagRequestSchema }).describe(
  'Wraps the TagRequest request under the tag key.',
)

export type WrappedTagRequestRequest = typeof WrappedTagRequestRequestSchema.infer

export const PreviewEmailLayoutResponseSchema = type({
  'errors?': type(
    type(
      type({
        'field?': type('string | null').describe(
          'The layout field that caused the error, if available.',
        ),
        'line?': type('number.integer | null').describe(
          'The line number where the error occurred, if available.',
        ),
        message: type('string').describe('A human-readable description of the error.'),
      }).describe('A rendering error with optional location information.'),
    ).array(),
  )
    .or('null')
    .describe('A list of errors encountered during rendering. Present when result is "error".'),
  'layout?': type(
    type({
      'html_body?': type('string | null').describe(
        'The fully rendered HTML body of the email layout.',
      ),
      'text_body?': type('string | null').describe(
        'The fully rendered plain text body of the email layout.',
      ),
    }),
  )
    .or('null')
    .describe('The rendered email layout, ready to be previewed.'),
  result: type("'success' | 'error'").describe('The result of the preview.'),
}).describe('A response to an email layout preview request.')

export type PreviewEmailLayoutResponse = typeof PreviewEmailLayoutResponseSchema.infer

export const ArchivePartialResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a partial.')

export type ArchivePartialResponse = typeof ArchivePartialResponseSchema.infer

export const AssetUploadSchema = type({
  content_length: type('number.integer').describe(
    'The byte length the PUT must send as Content-Length.',
  ),
  expires_in: type('number.integer').describe('Seconds until the upload URL expires.'),
  'filename?': type('string | null').describe('The filename from the request, when one was sent.'),
  key: type('string').describe('The storage key to send when creating the asset.'),
  mime_type: type('string').describe('The MIME type the PUT must send as Content-Type.'),
  upload_url: type('string').describe(
    'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
  ),
}).describe('A time-limited permission to upload an asset file directly to storage.')

export type AssetUpload = typeof AssetUploadSchema.infer

export const UpsertEnvironmentDefaultsRequestSchema = type({
  preference_set: EnvironmentDefaultsPreferenceSetSchema,
}).describe(
  'A request to replace the default settings for an environment. Send `preference_set` as `null` to clear the defaults.',
)

export type UpsertEnvironmentDefaultsRequest = typeof UpsertEnvironmentDefaultsRequestSchema.infer

export const AuditLogLocationSchema = type(
  type({
    'city?': type('string | null').describe('The city.'),
    'country_code?': type('string | null').describe('The country code.'),
    'region_code?': type('string | null').describe('The region code.'),
  }),
)
  .or('null')
  .describe('The location derived from the request IP address.')

export type AuditLogLocation = typeof AuditLogLocationSchema.infer

export const WrappedWorkflowResponseSchema = type({ workflow: WorkflowSchema }).describe(
  'Wraps the Workflow response under the `workflow` key.',
)

export type WrappedWorkflowResponse = typeof WrappedWorkflowResponseSchema.infer

export const PaginatedMessageTypeResponseSchema = type({
  entries: type(MessageTypeSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of MessageType. Contains a list of entries and page information.')

export type PaginatedMessageTypeResponse = typeof PaginatedMessageTypeResponseSchema.infer

export const HeadlessAccountChallengeSchema = type({
  algorithm: type("'sha256'").describe('The hash function to use.'),
  challenge: type('string').describe('The challenge to hash. It can be used for one account.'),
  difficulty: type('number.integer >= 0').describe(
    'How many leading zero bits the hash must have.',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the challenge stops being accepted.'),
}).describe(
  'A proof-of-work challenge. Find a nonce for which the SHA-256 hash of `<challenge>:<nonce>` starts with `difficulty` zero bits, then send both when creating the account. A difficulty of 0 means no proof of work is needed right now.',
)

export type HeadlessAccountChallenge = typeof HeadlessAccountChallengeSchema.infer

export const ExchangeForApiKeyResponseSchema = type({
  api_key: type('string').describe(
    'The API key exchanged from the service token, of the requested `type`.',
  ),
}).describe('Returns an API key that can be used to make requests to the public API.')

export type ExchangeForApiKeyResponse = typeof ExchangeForApiKeyResponseSchema.infer

export const GuideScheduledActivationParamsSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
  ),
  'until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
  ),
}).describe(
  'A request to schedule the activation of a guide. At least one of from or until must be provided.',
)

export type GuideScheduledActivationParams = typeof GuideScheduledActivationParamsSchema.infer

export const PreviewWorkflowTemplateRequestSchema = type({
  'actor?': type(RecipientReferenceSchema)
    .or('unknown | null')
    .describe('The actor to reference in the the workflow run.'),
  'data?': type('unknown').describe('The data to pass to the workflow template for rendering.'),
  recipient: RecipientReferenceSchema,
  'tenant?': type('string | null').describe(
    'The tenant to associate the workflow with. Must not contain whitespace.',
  ),
}).describe('A request to preview a workflow template.')

export type PreviewWorkflowTemplateRequest = typeof PreviewWorkflowTemplateRequestSchema.infer

export const TagsResponseSchema = type({
  entries: type(TagSchema).array().describe('Tags, ordered by name.'),
}).describe("A list of tags in the project's catalog.")

export type TagsResponse = typeof TagsResponseSchema.infer

export const TranslationRequestSchema = type({
  content: type('string').describe(
    'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
  ),
  format: type("'json' | 'po'").describe(
    'Indicates whether content is a JSON encoded object string or a string in the PO format.',
  ),
}).describe('A translation object with a content attribute used to update or create a translation.')

export type TranslationRequest = typeof TranslationRequestSchema.infer

export const WrappedTranslationRequestRequestSchema = type({
  translation: TranslationRequestSchema,
}).describe('Wraps the TranslationRequest request under the translation key.')

export type WrappedTranslationRequestRequest = typeof WrappedTranslationRequestRequestSchema.infer

export const PaginatedWorkflowResponseSchema = type({
  entries: type(WorkflowSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Workflow. Contains a list of entries and page information.')

export type PaginatedWorkflowResponse = typeof PaginatedWorkflowResponseSchema.infer

export const MemberSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the member joined the account.'),
  id: type('string.uuid').describe('The unique identifier of the member.'),
  role: type(
    "'owner' | 'admin' | 'member' | 'production_only_member' | 'billing' | 'support'",
  ).describe("The member's role in the account."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the member was last updated.'),
  user: MemberUserSchema,
}).describe('A member of the account.')

export type Member = typeof MemberSchema.infer

export const PaginatedMemberResponseSchema = type({
  entries: type(MemberSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Member. Contains a list of entries and page information.')

export type PaginatedMemberResponse = typeof PaginatedMemberResponseSchema.infer

export const PaginatedAuditLogResponseSchema = type({
  entries: type(AuditLogSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of AuditLog. Contains a list of entries and page information.')

export type PaginatedAuditLogResponse = typeof PaginatedAuditLogResponseSchema.infer

export const SourcesResponseSchema = type({
  entries: type(
    type({
      'custom_image_url?': type('string | null').describe('Custom image URL for the source.'),
      'description?': type('string | null').describe('Source description.'),
      'environment_settings?': type(type({ '[string]': SourceEnvironmentSettingsSchema }))
        .or('null')
        .describe(
          'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
        ),
      key: type('string').describe('Source key.'),
      name: type('string').describe('Source display name.'),
    }).describe('A source summary.'),
  )
    .array()
    .describe('Sources.'),
}).describe('Sources connected to the project.')

export type SourcesResponse = typeof SourcesResponseSchema.infer

export const AuditLogResourceSchema = type({
  id: type('string').describe(
    'The stored id of the resource. External user and object ids are not UUIDs.',
  ),
  'identifier?': type('string | null').describe(
    'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
  ),
  type: type
    .enumerated(
      'account',
      'account_user',
      'api_key',
      'asset',
      'audience',
      'broadcast',
      'channel',
      'channel_group',
      'email_layout',
      'environment',
      'environment_defaults',
      'event_action_mapping',
      'external_audience',
      'goal',
      'guide',
      'guide_group',
      'invite',
      'member',
      'message_type',
      'object',
      'partial',
      'permission_group',
      'preference_category',
      'preference_center',
      'preference_center_domain',
      'reusable_request',
      'service_token',
      'signing_key',
      'source',
      'subscription',
      'tag',
      'translation',
      'user',
      'variable',
      'view',
      'webhook',
      'workflow',
      'unknown',
    )
    .describe('The type of the resource.'),
}).describe(
  'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
)

export type AuditLogResource = typeof AuditLogResourceSchema.infer

export const PaginatedWarehouseResponseSchema = type({
  entries: type(WarehouseSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Warehouse. Contains a list of entries and page information.')

export type PaginatedWarehouseResponse = typeof PaginatedWarehouseResponseSchema.infer

export const HeadlessAccountStatusSchema = type({
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When an unclaimed account is deleted, or null once it has been claimed.'),
  status: type("'provisioning' | 'unclaimed' | 'claimed' | 'expired'").describe(
    'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
  ),
  usage_limits: type({
    message_limit: type('number.integer | null').describe(
      'How many messages the account can send.',
    ),
    workflow_run_limit: type('number.integer | null').describe(
      'How many workflow runs, one per recipient, the account can trigger.',
    ),
  }).describe(
    'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
  ),
}).describe('Where a headless account stands, from the point of view of the agent.')

export type HeadlessAccountStatus = typeof HeadlessAccountStatusSchema.infer

export const WrappedReusableRequestRequestRequestSchema = type({
  reusable_request: ReusableRequestRequestSchema,
}).describe('Wraps the ReusableRequestRequest request under the reusable_request key.')

export type WrappedReusableRequestRequestRequest =
  typeof WrappedReusableRequestRequestRequestSchema.infer

export const RequestTemplateHeadersStringSchema = type('string').describe(
  'A template string that should resolve to a JSON object representing the headers.',
)

export type RequestTemplateHeadersString = typeof RequestTemplateHeadersStringSchema.infer

export const PreviewWorkflowTemplateResponseSchema = type({
  content_type: type("'email' | 'in_app_feed' | 'push' | 'chat' | 'sms' | 'http'").describe(
    'The content type of the preview.',
  ),
  result: type("'success' | 'error'").describe('The result of the preview.'),
  template: type(
    type(
      type(type(type(EmailTemplateSchema).or(InAppFeedTemplateSchema)).or(PushTemplateSchema)).or(
        ChatTemplateSchema,
      ),
    ).or(SmsTemplateSchema),
  )
    .or(RequestTemplateSchema)
    .describe('The rendered template, ready to be previewed.'),
}).describe('A response to a preview workflow template request.')

export type PreviewWorkflowTemplateResponse = typeof PreviewWorkflowTemplateResponseSchema.infer

export const WrappedPreferenceCategoryResponseSchema = type({
  preference_category: PreferenceCategorySchema,
}).describe('Wraps the PreferenceCategory response under the `preference_category` key.')

export type WrappedPreferenceCategoryResponse = typeof WrappedPreferenceCategoryResponseSchema.infer

export const WrappedWarehouseSyncRequestRequestSchema = type({
  warehouse_sync: WarehouseSyncRequestSchema,
}).describe('Wraps the WarehouseSyncRequest request under the warehouse_sync key.')

export type WrappedWarehouseSyncRequestRequest =
  typeof WrappedWarehouseSyncRequestRequestSchema.infer

export const PaginatedChannelGroupResponseSchema = type({
  entries: type(ChannelGroupSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of ChannelGroup. Contains a list of entries and page information.')

export type PaginatedChannelGroupResponse = typeof PaginatedChannelGroupResponseSchema.infer

export const WhoamiResponseSchema = type({
  account_features: type({
    'batch_items_render_limit_allowed?': type('boolean').describe(
      'Whether batch rendering limits can be configured.',
    ),
    'custom_branding_allowed?': type('boolean').describe(
      'Whether custom branding can be applied to notifications.',
    ),
    'data_retention_days?': type('number.integer | null').describe(
      'Number of days data is retained, null for unlimited retention.',
    ),
    'data_warehouse_extension_allowed?': type('boolean').describe(
      'Whether data warehouse integration extensions are available.',
    ),
    'datadog_extension_allowed?': type('boolean').describe(
      'Whether Datadog integration extension is available.',
    ),
    'dsync_allowed?': type('boolean').describe(
      'Whether directory sync functionality is available.',
    ),
    'guides_monthly_notified_recipients_limit?': type('number.integer | null').describe(
      'Monthly limit for guide notification recipients, null for unlimited.',
    ),
    'guides_per_tenant_scope_allowed?': type('boolean').describe(
      'Whether per-tenant scope for guide messages is allowed.',
    ),
    'heap_extension_allowed?': type('boolean').describe(
      'Whether Heap integration extension is available.',
    ),
    'knock_branding_required?': type('boolean').describe(
      'Whether Knock branding is required to be displayed.',
    ),
    'litmus_email_preview_allowed?': type('boolean').describe(
      'Whether Litmus email preview integration is available.',
    ),
    'message_sent_limit?': type('number.integer | null').describe(
      'Monthly limit for messages sent, null for unlimited.',
    ),
    'new_relic_extension_allowed?': type('boolean').describe(
      'Whether New Relic integration extension is available.',
    ),
    'permission_groups_allowed?': type('boolean').describe(
      'Whether custom permission groups can be created.',
    ),
    'segment_extension_allowed?': type('boolean').describe(
      'Whether Segment integration extension is available.',
    ),
    'self_serve_allowed?': type('boolean').describe(
      'Whether self-service account management features are available.',
    ),
    'sso_allowed?': type('boolean').describe(
      'Whether single sign-on (SSO) is enabled for the account.',
    ),
    'tenant_preferences_allowed?': type('boolean').describe(
      'Whether tenant-level preferences are supported.',
    ),
    'translations_allowed?': type('boolean').describe(
      'Whether multi-language translations are supported.',
    ),
  }).describe('Account plan features and limits.'),
  account_name: type('string').describe('The display name of the account.'),
  account_slug: type('string').describe('The unique slug identifier for the account.'),
  'service_token_name?': type('string | null').describe(
    'The name of the service token if authenticated via service token, null for OAuth contexts.',
  ),
  type: type("'service_token' | 'oauth_context'").describe(
    'The type of authentication context - either a service token or OAuth user context.',
  ),
  'user_email?': type('string | null').describe(
    'The email of the authenticated user if in OAuth context, null for service token contexts.',
  ),
  'user_id?': type('string | null').describe(
    'The ID of the authenticated user if in OAuth context, null for service token contexts.',
  ),
  'user_name?': type('string | null').describe(
    'The name of the authenticated user if in OAuth context, null for service token contexts.',
  ),
}).describe('Information about the current calling scope.')

export type WhoamiResponse = typeof WhoamiResponseSchema.infer

export const WebhookRequestSchema = type({
  'active?': type('boolean | null').describe('Whether the webhook should be active.'),
  'description?': type('string | null').describe('An optional description of the webhook.'),
  event_types: type('string[]').describe(
    'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
  ),
  url: type('string').describe('The URL that the webhook will send events to.'),
}).describe('The request body for creating or updating an outbound webhook.')

export type WebhookRequest = typeof WebhookRequestSchema.infer

export const WrappedWebhookRequestRequestSchema = type({ webhook: WebhookRequestSchema }).describe(
  'Wraps the WebhookRequest request under the webhook key.',
)

export type WrappedWebhookRequestRequest = typeof WrappedWebhookRequestRequestSchema.infer

export const WrappedMessageTypeResponseSchema = type({ message_type: MessageTypeSchema }).describe(
  'Wraps the MessageType response under the `message_type` key.',
)

export type WrappedMessageTypeResponse = typeof WrappedMessageTypeResponseSchema.infer

export const PreferenceCategoriesResponseSchema = type({
  entries: type(PreferenceCategorySchema)
    .array()
    .describe('Preference categories, ordered by name.'),
}).describe("A list of preference categories in the project's catalog.")

export type PreferenceCategoriesResponse = typeof PreferenceCategoriesResponseSchema.infer

export const PaginatedItemSchemaResponseSchema = type({
  entries: type(ItemSchemaSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of ItemSchema. Contains a list of entries and page information.')

export type PaginatedItemSchemaResponse = typeof PaginatedItemSchemaResponseSchema.infer

export const WrappedMessageTypeRequestRequestSchema = type({
  message_type: MessageTypeRequestSchema,
}).describe('Wraps the MessageTypeRequest request under the message_type key.')

export type WrappedMessageTypeRequestRequest = typeof WrappedMessageTypeRequestRequestSchema.infer

export const GuideSchema = type({
  'activation_url_patterns?': type(GuideActivationUrlPatternSchema)
    .array()
    .describe('A list of activation url patterns that describe when the guide should be shown.'),
  active: type('boolean').describe('Whether the guide is active.'),
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the guide was archived.'),
  'channel_key?': type('string').describe('The key of the channel in which the guide exists.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the guide was created.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the guide was deleted.'),
  'description?': type('string | null').describe(
    'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
  ),
  environment: type('string').describe('The slug of the environment in which the guide exists.'),
  'guide_audience_conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
    ),
  key: type('string').describe(
    'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  ),
  name: type('string').describe(
    'A name for the guide. Must be at maximum 255 characters in length.',
  ),
  'semver?': type('string').describe('The semver of the guide.'),
  sha: type('string').describe('The SHA hash of the guide.'),
  'steps?': type(GuideStepSchema).array().describe('A list of guide step objects in the guide.'),
  'tags?': type('string[]').describe(
    'Use tags to organize resources internally within your account. For example, by team or product area.',
  ),
  'target_audience_key?': type('string | null').describe(
    'The key of the target audience for the guide. When not set, will default to targeting all users.',
  ),
  'target_property_conditions?': type(ConditionGroupSchema)
    .or('unknown | null')
    .describe(
      'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
    ),
  'type?': type('string').describe(
    'The type of the guide. This is derived from the message type of the guide steps.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the guide was last updated.'),
  'valid?': type('boolean').describe('Whether the guide is valid.'),
}).describe(
  'A guide defines an in-app guide that can be displayed to users based on priority and other conditions.',
)

export type Guide = typeof GuideSchema.infer

export const PaginatedGuideResponseSchema = type({
  entries: type(GuideSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Guide. Contains a list of entries and page information.')

export type PaginatedGuideResponse = typeof PaginatedGuideResponseSchema.infer

export const ArchiveAudienceResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving an audience.')

export type ArchiveAudienceResponse = typeof ArchiveAudienceResponseSchema.infer

export const HeadlessAccountClaimSchema = type({
  claim_url: type('string').describe(
    'The dashboard link the person opens and signs in with the email given when the claim started.',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the link and code stop working.'),
  user_code: type('string').describe(
    'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
  ),
}).describe('A claim an agent started for a person, with the link and code to show them.')

export type HeadlessAccountClaim = typeof HeadlessAccountClaimSchema.infer

export const WrappedGuideResponseSchema = type({ guide: GuideSchema }).describe(
  'Wraps the Guide response under the `guide` key.',
)

export type WrappedGuideResponse = typeof WrappedGuideResponseSchema.infer

export const EmailTemplateSettingsSchema = type({
  'attachment_key?': type('string | null').describe(
    "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
  ),
  'layout_key?': type('string | null').describe(
    'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
  ),
  'pre_content?': type('string | null').describe(
    'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
  ),
}).describe(
  'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
)

export type EmailTemplateSettings = typeof EmailTemplateSettingsSchema.infer

export const EnvironmentSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the environment was created.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of when the environment was deleted.'),
  'hide_pii_data?': type('boolean').describe(
    'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
  ),
  'label_color?': type('string | null').describe(
    'The color of the environment label to display in the dashboard.',
  ),
  'last_commit_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp of the most-recent commit in the environment.'),
  name: type('string').describe(
    'A human-readable name for the environment. Cannot exceed 255 characters.',
  ),
  order: type('number.integer').describe(
    'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
  ),
  owner: type("'system' | 'user'").describe(
    "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
  ),
  slug: type('string').describe('A unique slug for the environment. Cannot exceed 255 characters.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the environment was last updated.'),
  visibility: type("'visible' | 'hidden'").describe(
    'Whether the environment is part of the account catalog.',
  ),
}).describe('An environment object.')

export type Environment = typeof EnvironmentSchema.infer

export const CommitAllResponseSchema = type({
  result: type('string').describe('The result of the commit operation.'),
}).describe('The response from committing all changes.')

export type CommitAllResponse = typeof CommitAllResponseSchema.infer

export const WrappedCommitResponseSchema = type({
  commit: CommitSchema,
  promote_group: PromoteGroupSchema,
}).describe('Wraps the Commit response under the `commit` key.')

export type WrappedCommitResponse = typeof WrappedCommitResponseSchema.infer

export const PaginatedReusableRequestResponseSchema = type({
  entries: type(ReusableRequestSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of ReusableRequest. Contains a list of entries and page information.')

export type PaginatedReusableRequestResponse = typeof PaginatedReusableRequestResponseSchema.infer

export const PaginatedCommitResponseSchema = type({
  entries: type(CommitSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Commit. Contains a list of entries and page information.')

export type PaginatedCommitResponse = typeof PaginatedCommitResponseSchema.infer

export const WrappedTagResponseSchema = type({ tag: TagSchema }).describe(
  'Wraps the Tag response under the `tag` key.',
)

export type WrappedTagResponse = typeof WrappedTagResponseSchema.infer

export const HeadlessAccountCreateRequestSchema = type({
  'proof_of_work?': type({
    challenge: type('string').describe('The challenge, as issued.'),
    nonce: type('string')
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe('The nonce that solves the challenge, at most 64 bytes.'),
  }).describe('A challenge from the challenge endpoint and the nonce that solves it.'),
}).describe('The solved proof-of-work challenge, when one is required.')

export type HeadlessAccountCreateRequest = typeof HeadlessAccountCreateRequestSchema.infer

export const PaginatedPartialResponseSchema = type({
  entries: type(PartialSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Partial. Contains a list of entries and page information.')

export type PaginatedPartialResponse = typeof PaginatedPartialResponseSchema.infer

export const WrappedGoalAttachmentRequestRequestSchema = type({
  attachment: GoalAttachmentRequestSchema,
}).describe('Wraps the GoalAttachmentRequest request under the attachment key.')

export type WrappedGoalAttachmentRequestRequest =
  typeof WrappedGoalAttachmentRequestRequestSchema.infer

export const PaginatedChannelResponseSchema = type({
  entries: type(ChannelSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Channel. Contains a list of entries and page information.')

export type PaginatedChannelResponse = typeof PaginatedChannelResponseSchema.infer

export const PaginatedEnvironmentResponseSchema = type({
  entries: type(EnvironmentSchema).array().describe('A list of entries.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of Environment. Contains a list of entries and page information.')

export type PaginatedEnvironmentResponse = typeof PaginatedEnvironmentResponseSchema.infer

export const ArchiveBroadcastResponseSchema = type({
  result: type('string').describe('The result of the archive operation.'),
}).describe('The response from archiving a broadcast.')

export type ArchiveBroadcastResponse = typeof ArchiveBroadcastResponseSchema.infer

export const PromoteAllResponseSchema = type({
  promote_group: type(PromoteGroupSchema)
    .or('null')
    .describe('A summary of the promote, or null if there were no changes to promote.'),
  result: type('string').describe('The result of the promote operation.'),
}).describe('The response from promoting all changes.')

export type PromoteAllResponse = typeof PromoteAllResponseSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1VariablesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const putV1VariablesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': VariableRequestSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteV1VariablesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
})

export const getV1GoalsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(GoalSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Goal. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ShowWorkflowResponseSchema['~standard'] },
})

export const putV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ workflow: WorkflowRequestSchema }).describe(
      'Wraps the WorkflowRequest request under the workflow key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    )['~standard'],
  },
})

export const deleteV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
      workflow: WorkflowSchema,
    }).describe('The response from archiving a workflow.')['~standard'],
  },
})

export const getV1CommitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': CommitSchema['~standard'] },
})

export const getV1SourcesKeyStatusHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': SourceStatusResponseSchema['~standard'] },
})

export const putV1PartialsPartialKeyValidateHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ partial: PartialRequestSchema }).describe(
      'Wraps the PartialRequest request under the partial key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    )['~standard'],
  },
})

export const getV1ChannelProvidersHandler = defineHandler({
  response: { '~standard': ChannelProvidersResponseSchema['~standard'] },
})

export const getV1WhoamiHandler = defineHandler({
  response: { '~standard': WhoamiResponseSchema['~standard'] },
})

export const getV1SourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'environment_settings'[]"),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SourcesResponseSchema['~standard'] },
})

export const postV1EmailLayoutsPreviewHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': PreviewEmailLayoutRequestSchema['~standard'] },
  response: { '~standard': PreviewEmailLayoutResponseSchema['~standard'] },
})

export const putV1WorkflowsWorkflowKeyValidateHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ workflow: WorkflowRequestSchema }).describe(
      'Wraps the WorkflowRequest request under the workflow key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    )['~standard'],
  },
})

export const getV1MessageTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(MessageTypeSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of MessageType. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1GoalsGoalKeyHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoalSchema['~standard'] },
})

export const putV1GoalsGoalKeyHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ goal: GoalRequestSchema }).describe(
      'Wraps the GoalRequest request under the goal key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ goal: GoalSchema }).describe(
      'Wraps the Goal response under the `goal` key.',
    )['~standard'],
  },
})

export const deleteV1GoalsGoalKeyHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a goal.')['~standard'],
  },
})

export const getV1EnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(EnvironmentSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of Environment. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const postV1EnvironmentsHandler = defineHandler({
  json: { '~standard': CreateEnvironmentRequestSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ asset_id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving an asset.')['~standard'],
  },
})

export const getV1AssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(AssetSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Asset. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const postV1AssetsHandler = defineHandler({
  json: { '~standard': AssetCreateRequestSchema['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': BroadcastSchema['~standard'] },
})

export const putV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ broadcast: BroadcastRequestSchema }).describe(
      'Wraps the BroadcastRequest request under the broadcast key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    )['~standard'],
  },
})

export const deleteV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a broadcast.')['~standard'],
  },
})

export const postV1FeedbackHandler = defineHandler({
  json: { '~standard': FeedbackRequestSchema['~standard'] },
  response: {
    '~standard': type({ feedback: FeedbackSchema }).describe(
      'Wraps the Feedback response under the `feedback` key.',
    )['~standard'],
  },
})

export const postV1TemplatesPreviewHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': PreviewTemplateRequestSchema['~standard'] },
  response: { '~standard': PreviewTemplateResponseSchema['~standard'] },
})

export const putV1GuidesGuideKeyActivateHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': GuideActivationParamsSchema['~standard'] },
  response: {
    '~standard': type({ guide: GuideSchema }).describe(
      'Wraps the Guide response under the `guide` key.',
    )['~standard'],
  },
})

export const putV1AudiencesAudienceKeyDiscardHandler = defineHandler({
  param: { '~standard': type({ audience_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    )['~standard'],
  },
})

export const putV1CommitsPromoteHandler = defineHandler({
  query: {
    '~standard': type({
      to_environment: 'string',
      'branch?': 'string',
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      promote_group: type(PromoteGroupSchema)
        .or('null')
        .describe('A summary of the promote, or null if there were no changes to promote.'),
      result: type('string').describe('The result of the promote operation.'),
    }).describe('The response from promoting all changes.')['~standard'],
  },
})

export const putV1WarehouseSyncsWarehouseSyncKeyRunHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    )['~standard'],
  },
})

export const getV1GuidesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(GuideSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Guide. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const postV1HeadlessAccountsHandler = defineHandler({
  json: { '~standard': HeadlessAccountCreateRequestSchema['~standard'] },
  response: { '~standard': HeadlessAccountSchema['~standard'] },
})

export const getV1AudiencesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(AudienceSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Audience. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const postV1HeadlessAccountsChallengeHandler = defineHandler({
  response: { '~standard': HeadlessAccountChallengeSchema['~standard'] },
})

export const putV1ReusableRequestsReusableRequestKeyDiscardHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    )['~standard'],
  },
})

export const getV1TranslationsHandler = defineHandler({
  query: {
    '~standard': type({
      'locale_code?': 'string',
      'namespace?': 'string',
      'tenant?': 'string',
      'format?': "'json' | 'po'",
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(TranslationSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of Translation. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1TranslationsLocaleCodeHandler = defineHandler({
  param: { '~standard': type({ locale_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'format?': "'json' | 'po'",
      'namespace?': 'string',
      'tenant?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    )['~standard'],
  },
})

export const putV1TranslationsLocaleCodeHandler = defineHandler({
  param: { '~standard': type({ locale_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      namespace: 'string',
      'tenant?': 'string',
      'format?': "'json' | 'po'",
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ translation: TranslationRequestSchema }).describe(
      'Wraps the TranslationRequest request under the translation key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    )['~standard'],
  },
})

export const putV1BroadcastsBroadcastKeyUnarchiveHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    )['~standard'],
  },
})

export const putV1GoalsGoalKeyValidateHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ goal: GoalRequestSchema }).describe(
      'Wraps the GoalRequest request under the goal key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ goal: GoalSchema }).describe(
      'Wraps the Goal response under the `goal` key.',
    )['~standard'],
  },
})

export const putV1TagsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({ tag: TagRequestSchema }).describe(
      'Wraps the TagRequest request under the tag key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ tag: TagSchema }).describe('Wraps the Tag response under the `tag` key.')[
      '~standard'
    ],
  },
})

export const deleteV1TagsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postV1SourcesKeyRehearseHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: { '~standard': SourceRehearseRequestSchema['~standard'] },
  response: { '~standard': SourceRehearseResponseSchema['~standard'] },
})

export const getV1SchemasHandler = defineHandler({
  query: {
    '~standard': type({ 'item_type?': 'string', 'environment?': 'string', 'branch?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      entries: type(ItemSchemaSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of ItemSchema. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1ChannelGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(ChannelGroupSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1PartialsPartialKeyHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': PartialSchema['~standard'] },
})

export const putV1PartialsPartialKeyHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ partial: PartialRequestSchema }).describe(
      'Wraps the PartialRequest request under the partial key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    )['~standard'],
  },
})

export const deleteV1PartialsPartialKeyHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a partial.')['~standard'],
  },
})

export const getV1VariablesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'type?': "'public' | 'secret'",
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(VariableSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Variable. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1GuidesGuideKeyHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': GuideSchema['~standard'] },
})

export const putV1GuidesGuideKeyHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ guide: GuideRequestSchema }).describe(
      'Wraps the GuideRequest request under the guide key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ guide: GuideSchema }).describe(
      'Wraps the Guide response under the `guide` key.',
    )['~standard'],
  },
})

export const deleteV1GuidesGuideKeyHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a guide.')['~standard'],
  },
})

export const getV1SourcesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putV1SourcesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ source: SourceRequestSchema }).describe(
      'Wraps the SourceRequest request under the source key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ source: SourceSchema }).describe(
      'Wraps the Source response under the `source` key.',
    )['~standard'],
  },
})

export const deleteV1SourcesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
})

export const putV1ReusableRequestsReusableRequestKeyValidateHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ reusable_request: ReusableRequestRequestSchema }).describe(
      'Wraps the ReusableRequestRequest request under the reusable_request key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    )['~standard'],
  },
})

export const putV1CommitsIdPromoteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ commit: CommitSchema, promote_group: PromoteGroupSchema }).describe(
      'Wraps the Commit response under the `commit` key.',
    )['~standard'],
  },
})

export const getV1HeadlessAccountsStatusHandler = defineHandler({
  response: { '~standard': HeadlessAccountStatusSchema['~standard'] },
})

export const putV1MessageTypesMessageTypeKeyValidateHandler = defineHandler({
  param: { '~standard': type({ message_type_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ message_type: MessageTypeRequestSchema }).describe(
      'Wraps the MessageTypeRequest request under the message_type key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ message_type: MessageTypeSchema }).describe(
      'Wraps the MessageType response under the `message_type` key.',
    )['~standard'],
  },
})

export const putV1WorkflowsWorkflowKeyUnarchiveHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    )['~standard'],
  },
})

export const getV1ChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string.uuid',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'environment_settings'[]"),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(ChannelSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Channel. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: { '~standard': type({ environment_slug: 'string' })['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const putV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: { '~standard': type({ environment_slug: 'string' })['~standard'] },
  json: { '~standard': UpdateEnvironmentRequestSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const deleteV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: { '~standard': type({ environment_slug: 'string' })['~standard'] },
})

export const getV1PartialsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(PartialSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Partial. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1ChannelProvidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ provider_id: 'string' })['~standard'] },
  response: { '~standard': ChannelProviderSchema['~standard'] },
})

export const putV1WarehouseSyncsWarehouseSyncKeySettingsHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: { '~standard': WarehouseSyncSettingsRequestSchema['~standard'] },
  response: {
    '~standard': type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    )['~standard'],
  },
})

export const getV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: { '~standard': type({ message_type_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': MessageTypeSchema['~standard'] },
})

export const putV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: { '~standard': type({ message_type_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ message_type: MessageTypeRequestSchema }).describe(
      'Wraps the MessageTypeRequest request under the message_type key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ message_type: MessageTypeSchema }).describe(
      'Wraps the MessageType response under the `message_type` key.',
    )['~standard'],
  },
})

export const getV1MembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const deleteV1MembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getV1AudiencesAudienceKeyHandler = defineHandler({
  param: { '~standard': type({ audience_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': AudienceSchema['~standard'] },
})

export const putV1AudiencesAudienceKeyHandler = defineHandler({
  param: { '~standard': type({ audience_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ audience: AudienceRequestSchema }).describe(
      'Wraps the AudienceRequest request under the audience key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    )['~standard'],
  },
})

export const deleteV1AudiencesAudienceKeyHandler = defineHandler({
  param: { '~standard': type({ audience_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving an audience.')['~standard'],
  },
})

export const getV1WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'event_type?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(WebhookSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Webhook. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const postV1WebhooksHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({ webhook: WebhookRequestSchema }).describe(
      'Wraps the WebhookRequest request under the webhook key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ webhook: WebhookSchema }).describe(
      'Wraps the Webhook response under the `webhook` key.',
    )['~standard'],
  },
})

export const putV1PartialsPartialKeyDiscardHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    )['~standard'],
  },
})

export const getV1PreferenceCenterHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.')['~standard'],
  },
})

export const putV1PreferenceCenterHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      config: type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('A preference center configuration payload.')['~standard'],
  },
  response: {
    '~standard': type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.')['~standard'],
  },
})

export const putV1CommitsIdRevertHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ commit: CommitSchema }).describe(
      'The response from reverting a commit, with the new commit under `commit`.',
    )['~standard'],
  },
})

export const getV1CommitsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': 'string',
      'promote_group_id?': 'string.uuid',
      'promoted_from_environment?': 'string',
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(CommitSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Commit. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const putV1CommitsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the commit operation.'),
    }).describe('The response from committing all changes.')['~standard'],
  },
})

export const postV1HeadlessAccountsClaimHandler = defineHandler({
  json: { '~standard': HeadlessAccountClaimRequestSchema['~standard'] },
  response: { '~standard': HeadlessAccountClaimSchema['~standard'] },
})

export const getV1WarehousesWarehouseKeyHandler = defineHandler({
  param: { '~standard': type({ warehouse_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': WarehouseSchema['~standard'] },
})

export const getV1BillingSummaryHandler = defineHandler({
  response: { '~standard': BillingSummarySchema['~standard'] },
})

export const getV1WarehouseSyncsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(WarehouseSyncSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1SchemasItemTypeHandler = defineHandler({
  param: { '~standard': type({ item_type: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putV1SchemasItemTypeHandler = defineHandler({
  param: { '~standard': type({ item_type: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putV1BroadcastsBroadcastKeyCancelHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    )['~standard'],
  },
})

export const getV1ReusableRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(ReusableRequestSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: { '~standard': type({ environment_slug: 'string' })['~standard'] },
  response: { '~standard': EnvironmentDefaultsSchema['~standard'] },
})

export const putV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: { '~standard': type({ environment_slug: 'string' })['~standard'] },
  json: { '~standard': UpsertEnvironmentDefaultsRequestSchema['~standard'] },
  response: { '~standard': EnvironmentDefaultsSchema['~standard'] },
})

export const getV1BranchesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(BranchSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Branch. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const putV1PartialsPartialKeyUnarchiveHandler = defineHandler({
  param: { '~standard': type({ partial_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    )['~standard'],
  },
})

export const getV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ReusableRequestSchema['~standard'] },
})

export const putV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ reusable_request: ReusableRequestRequestSchema }).describe(
      'Wraps the ReusableRequestRequest request under the reusable_request key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    )['~standard'],
  },
})

export const deleteV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a reusable request.')['~standard'],
  },
})

export const getV1PreferenceCategoriesHandler = defineHandler({
  response: { '~standard': PreferenceCategoriesResponseSchema['~standard'] },
})

export const getV1AuditLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'action?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'actor_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type.enumerated(
            'account',
            'account_user',
            'api_key',
            'asset',
            'audience',
            'broadcast',
            'channel',
            'channel_group',
            'email_layout',
            'environment',
            'environment_defaults',
            'event_action_mapping',
            'external_audience',
            'goal',
            'guide',
            'guide_group',
            'invite',
            'member',
            'message_type',
            'object',
            'partial',
            'permission_group',
            'preference_category',
            'preference_center',
            'preference_center_domain',
            'reusable_request',
            'service_token',
            'signing_key',
            'source',
            'subscription',
            'tag',
            'translation',
            'user',
            'variable',
            'view',
            'webhook',
            'workflow',
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
                'account',
                'account_user',
                'api_key',
                'asset',
                'audience',
                'broadcast',
                'channel',
                'channel_group',
                'email_layout',
                'environment',
                'environment_defaults',
                'event_action_mapping',
                'external_audience',
                'goal',
                'guide',
                'guide_group',
                'invite',
                'member',
                'message_type',
                'object',
                'partial',
                'permission_group',
                'preference_category',
                'preference_center',
                'preference_center_domain',
                'reusable_request',
                'service_token',
                'signing_key',
                'source',
                'subscription',
                'tag',
                'translation',
                'user',
                'variable',
                'view',
                'webhook',
                'workflow',
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(AuditLogSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of AuditLog. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: { '~standard': type({ email_layout_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': EmailLayoutSchema['~standard'] },
})

export const putV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: { '~standard': type({ email_layout_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ email_layout: EmailLayoutRequestSchema }).describe(
      'Wraps the EmailLayoutRequest request under the email_layout key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ email_layout: EmailLayoutSchema }).describe(
      'Wraps the EmailLayout response under the `email_layout` key.',
    )['~standard'],
  },
})

export const putV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: {
    '~standard': type({
      goal_key: 'string',
      resource_type: "'workflow' | 'guide' | 'broadcast'",
      resource_key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({ attachment: GoalAttachmentRequestSchema }).describe(
      'Wraps the GoalAttachmentRequest request under the attachment key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ attachment: GoalResourceAttachmentSchema }).describe(
      'Wraps the GoalResourceAttachment response under the `attachment` key.',
    )['~standard'],
  },
})

export const deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: {
    '~standard': type({
      goal_key: 'string',
      resource_type: "'workflow' | 'guide' | 'broadcast'",
      resource_key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the detach operation.'),
    }).describe('The response from detaching a goal.')['~standard'],
  },
})

export const putV1BroadcastsBroadcastKeyRunHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': BroadcastRunRequestSchema['~standard'] },
  response: { '~standard': BroadcastRunResponseSchema['~standard'] },
})

export const postV1PartialsPreviewHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': PreviewPartialRequestSchema['~standard'] },
  response: { '~standard': PreviewPartialResponseSchema['~standard'] },
})

export const postV1AssetsUploadsHandler = defineHandler({
  json: { '~standard': AssetUploadRequestSchema['~standard'] },
  response: { '~standard': AssetUploadSchema['~standard'] },
})

export const getV1WarehousesHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(WarehouseSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Warehouse. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const putV1EmailLayoutsEmailLayoutKeyValidateHandler = defineHandler({
  param: { '~standard': type({ email_layout_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ email_layout: EmailLayoutRequestSchema }).describe(
      'Wraps the EmailLayoutRequest request under the email_layout key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ email_layout: EmailLayoutSchema }).describe(
      'Wraps the EmailLayout response under the `email_layout` key.',
    )['~standard'],
  },
})

export const putV1ReusableRequestsReusableRequestKeyUnarchiveHandler = defineHandler({
  param: { '~standard': type({ reusable_request_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    )['~standard'],
  },
})

export const getV1MembersHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': 'string',
      'email?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(MemberSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Member. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string', step_ref: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': PreviewWorkflowTemplateRequestSchema['~standard'] },
  response: { '~standard': PreviewWorkflowTemplateResponseSchema['~standard'] },
})

export const putV1TranslationsLocaleCodeValidateHandler = defineHandler({
  param: { '~standard': type({ locale_code: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ translation: TranslationRequestSchema }).describe(
      'Wraps the TranslationRequest request under the translation key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    )['~standard'],
  },
})

export const getV1WarehouseSyncsWarehouseSyncKeyRunsHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      entries: type(WarehouseSyncRunSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const putV1PreferenceCategoriesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({ preference_category: PreferenceCategorySchema }).describe(
      'Wraps the PreferenceCategory response under the `preference_category` key.',
    )['~standard'],
  },
})

export const deleteV1PreferenceCategoriesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const putV1BranchesBranchSlugRebaseHandler = defineHandler({
  param: { '~standard': type({ branch_slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': BranchSchema['~standard'] },
})

export const getV1BroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(BroadcastSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Broadcast. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const getV1WorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(WorkflowSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Workflow. Contains a list of entries and page information.')[
      '~standard'
    ],
  },
})

export const putV1WorkflowsWorkflowKeyDiscardHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    )['~standard'],
  },
})

export const putV1GuidesGuideKeyValidateHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ guide: GuideRequestSchema }).describe(
      'Wraps the GuideRequest request under the guide key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ guide: GuideSchema }).describe(
      'Wraps the Guide response under the `guide` key.',
    )['~standard'],
  },
})

export const putV1WorkflowsWorkflowKeyRunHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': RunWorkflowRequestSchema['~standard'] },
  response: { '~standard': RunWorkflowResponseSchema['~standard'] },
})

export const putV1BroadcastsBroadcastKeySendHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: { '~standard': BroadcastSendRequestSchema['~standard'] },
  response: {
    '~standard': type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    )['~standard'],
  },
})

export const putV1GuidesGuideKeyDiscardHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  response: {
    '~standard': type({ guide: GuideSchema }).describe(
      'Wraps the Guide response under the `guide` key.',
    )['~standard'],
  },
})

export const putV1BroadcastsBroadcastKeyValidateHandler = defineHandler({
  param: { '~standard': type({ broadcast_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ broadcast: BroadcastRequestSchema }).describe(
      'Wraps the BroadcastRequest request under the broadcast key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    )['~standard'],
  },
})

export const putV1GuidesGuideKeyUnarchiveHandler = defineHandler({
  param: { '~standard': type({ guide_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({ guide: GuideSchema }).describe(
      'Wraps the Guide response under the `guide` key.',
    )['~standard'],
  },
})

export const putV1SchemasItemTypeValidateHandler = defineHandler({
  param: { '~standard': type({ item_type: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: { '~standard': type({ channel_group_key: 'string' })['~standard'] },
  response: { '~standard': ChannelGroupSchema['~standard'] },
})

export const putV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: { '~standard': type({ channel_group_key: 'string' })['~standard'] },
  json: {
    '~standard': type({ channel_group: ChannelGroupRequestSchema }).describe(
      'Wraps the ChannelGroupRequest request under the channel_group key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ channel_group: ChannelGroupSchema }).describe(
      'Wraps the ChannelGroup response under the `channel_group` key.',
    )['~standard'],
  },
})

export const deleteV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: { '~standard': type({ channel_group_key: 'string' })['~standard'] },
})

export const getV1SourcesKeyEventsHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': SourceEventsResponseSchema['~standard'] },
})

export const putV1WarehouseSyncsWarehouseSyncKeyValidateHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
      'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
      'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
    )['~standard'],
  },
})

export const getV1SourceProvidersHandler = defineHandler({
  response: { '~standard': SourceProvidersResponseSchema['~standard'] },
})

export const putV1AudiencesAudienceKeyValidateHandler = defineHandler({
  param: { '~standard': type({ audience_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({ audience: AudienceRequestSchema }).describe(
      'Wraps the AudienceRequest request under the audience key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    )['~standard'],
  },
})

export const getV1TagsHandler = defineHandler({
  response: { '~standard': TagsResponseSchema['~standard'] },
})

export const putV1PreferenceCenterResetHandler = defineHandler({
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.')['~standard'],
  },
})

export const postV1ApiKeysExchangeHandler = defineHandler({
  query: {
    '~standard': type({ 'environment?': 'string', 'type?': "'secret' | 'public'" })['~standard'],
  },
  response: {
    '~standard': type({
      api_key: type('string').describe(
        'The API key exchanged from the service token, of the requested `type`.',
      ),
    }).describe('Returns an API key that can be used to make requests to the public API.')[
      '~standard'
    ],
  },
})

export const getV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({ webhook: WebhookRequestSchema }).describe(
      'Wraps the WebhookRequest request under the webhook key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ webhook: WebhookSchema }).describe(
      'Wraps the Webhook response under the `webhook` key.',
    )['~standard'],
  },
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type('string').describe('The result of the archive operation.'),
    }).describe('The response from archiving a webhook.')['~standard'],
  },
})

export const getV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': WarehouseSyncSchema['~standard'] },
})

export const putV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: { '~standard': type({ warehouse_sync_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
      'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    )['~standard'],
  },
})

export const postV1GoalsGoalKeyCloneHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  json: {
    '~standard': type({ clone: CloneGoalRequestSchema }).describe(
      'Wraps the CloneGoalRequest request under the clone key.',
    )['~standard'],
  },
  response: {
    '~standard': type({ goal: GoalSchema }).describe(
      'Wraps the Goal response under the `goal` key.',
    )['~standard'],
  },
})

export const putV1WorkflowsWorkflowKeyActivateHandler = defineHandler({
  param: { '~standard': type({ workflow_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string', 'branch?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type('boolean').describe(
        'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    )['~standard'],
  },
})

export const getV1ChannelsChannelKeyHandler = defineHandler({
  param: { '~standard': type({ channel_key: 'string' })['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getV1EmailLayoutsHandler = defineHandler({
  query: {
    '~standard': type({
      'environment?': 'string',
      'branch?': 'string',
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      entries: type(EmailLayoutSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of EmailLayout. Contains a list of entries and page information.',
    )['~standard'],
  },
})

export const getV1SourceProvidersKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'branding' | 'default_action_mappings' | 'example_payloads' | 'preprocessing_script' | 'static_fields'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': SourceProviderResponseSchema['~standard'] },
})

export const getV1BranchesBranchSlugHandler = defineHandler({
  param: { '~standard': type({ branch_slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': BranchSchema['~standard'] },
})

export const postV1BranchesBranchSlugHandler = defineHandler({
  param: { '~standard': type({ branch_slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: { '~standard': BranchSchema['~standard'] },
})

export const deleteV1BranchesBranchSlugHandler = defineHandler({
  param: { '~standard': type({ branch_slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
})

export const getV1SourcesKeyLogsHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environment?': 'string',
      'date?': 'string',
      'starting_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ending_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event?': 'string',
      'id?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'actions'[]"),
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SourceLogsResponseSchema['~standard'] },
})

export const getV1GoalsGoalKeyAttachmentsHandler = defineHandler({
  param: { '~standard': type({ goal_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      attachments: type(GoalResourceAttachmentSchema)
        .array()
        .describe("The goal's attachments in the environment."),
    }).describe("The goal's attachments in the environment.")['~standard'],
  },
})
