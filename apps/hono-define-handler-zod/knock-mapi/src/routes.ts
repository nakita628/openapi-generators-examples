import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InAppFeedChannelSettingsSchema = z
  .object({
    link_tracking: z
      .boolean()
      .meta({
        description: 'Whether to track link clicks on in-app feed notifications.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ link_tracking: true }],
  })

export type InAppFeedChannelSettings = z.infer<typeof InAppFeedChannelSettingsSchema>

export const TranslationSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
      }),
    format: z
      .enum(['json', 'po'])
      .meta({
        description:
          'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the translation was created.' }),
    locale_code: z.string().meta({ description: 'The locale code for the translation object.' }),
    namespace: z
      .string()
      .meta({
        description:
          'An optional namespace for the translation to help categorize your translations.',
      }),
    tenant: z
      .string()
      .meta({
        description: 'An optional tenant identifier to scope the translation to a specific tenant.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the translation was last updated.' }),
  })
  .meta({
    description: 'A translation object.',
    examples: [
      {
        content: '{"hello":"Hello, world!"}',
        format: 'json',
        inserted_at: '2021-01-01T00:00:00Z',
        locale_code: 'en',
        namespace: 'my_app',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type Translation = z.infer<typeof TranslationSchema>

export const FeedbackSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the feedback was received.' }),
    id: z.uuid().meta({ description: 'The unique identifier of the feedback.' }),
  })
  .meta({
    description: 'Feedback received by Knock.',
    examples: [{ created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' }],
  })

export type Feedback = z.infer<typeof FeedbackSchema>

export const SourceProvidersResponseSchema = z
  .object({
    entries: z
      .array(
        z
          .object({
            key: z.string().meta({ description: 'Provider key.' }),
            provider: z
              .object({
                description: z.string().meta({ description: 'Provider display description.' }),
                name: z.string().meta({ description: 'Provider display name.' }),
              })
              .meta({ description: 'Provider display metadata.' }),
            version: z.string().meta({ description: 'Provider version.' }),
          })
          .meta({ description: 'A source provider summary.' }),
      )
      .meta({ description: 'Source providers.' }),
  })
  .meta({
    description: 'Source providers available for creating sources.',
    examples: [
      {
        entries: [
          {
            key: 'segment',
            provider: { description: 'Receive customer events from Segment.', name: 'Segment' },
            version: '1.0.0',
          },
        ],
      },
    ],
  })

export type SourceProvidersResponse = z.infer<typeof SourceProvidersResponseSchema>

export const SmsChannelSettingsSchema = z
  .object({
    link_tracking: z
      .boolean()
      .meta({ description: 'Whether to track link clicks on SMS notifications.', examples: [true] })
      .exactOptional(),
  })
  .meta({
    description:
      'SMS channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ link_tracking: true }],
  })

export type SmsChannelSettings = z.infer<typeof SmsChannelSettingsSchema>

export const AssetSchema = z
  .object({
    asset_type: z.string().meta({ description: 'The type of asset.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when this asset was created.' }),
    filename: z
      .string()
      .nullable()
      .meta({ description: 'The human-readable filename for this asset.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The unique ID for this asset.' }),
    mime_type: z.string().meta({ description: 'The MIME type for this asset.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when this asset was last updated.' }),
    url: z.string().meta({ description: 'The public URL for this asset.' }),
  })
  .meta({
    description: 'An uploaded asset file for an account.',
    examples: [
      {
        asset_type: 'library_asset',
        created_at: '2021-01-01T00:00:00Z',
        filename: 'logo.png',
        id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
        mime_type: 'image/png',
        updated_at: '2021-01-01T00:00:00Z',
        url: 'https://assets.example.com/acc_123/proj_123/asset.png',
      },
    ],
  })

export type Asset = z.infer<typeof AssetSchema>

export const PageInfoSchema = z
  .object({
    after: z
      .string()
      .nullable()
      .meta({
        description:
          'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
      })
      .exactOptional(),
    before: z
      .string()
      .nullable()
      .meta({
        description:
          'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
      })
      .exactOptional(),
    page_size: z.int().meta({ description: 'The number of entries to fetch per-page.' }),
  })
  .meta({
    description: 'The information about a paginated result.',
    examples: [{ after: null, before: null, page_size: 25 }],
  })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const PaginatedAssetResponseSchema = z
  .object({
    entries: z.array(AssetSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Asset. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            asset_type: 'library_asset',
            created_at: '2021-01-01T00:00:00Z',
            filename: 'logo.png',
            id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
            mime_type: 'image/png',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://assets.example.com/acc_123/proj_123/asset.png',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedAssetResponse = z.infer<typeof PaginatedAssetResponseSchema>

export const ConditionSchema = z
  .object({
    argument: z
      .string()
      .nullable()
      .meta({
        description:
          'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
        examples: ['some_property'],
      })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({
        description: 'The operator to use in the evaluation of the condition.',
        examples: ['equal_to'],
      }),
    variable: z
      .string()
      .meta({
        description:
          'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
        examples: ['recipient.property'],
      }),
  })
  .meta({
    description: 'A condition to be evaluated.',
    examples: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
  })

export type Condition = z.infer<typeof ConditionSchema>

export const ConditionGroupAllMatchSchema = z
  .object({
    all: z.array(ConditionSchema).meta({ description: 'A list of conditions.' }).exactOptional(),
  })
  .meta({
    description: 'A group of conditions that must all be met.',
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  })

export type ConditionGroupAllMatch = z.infer<typeof ConditionGroupAllMatchSchema>

export const ConditionGroupAnyMatchSchema = z
  .object({
    any: z
      .array(z.union([ConditionSchema, ConditionGroupAllMatchSchema]))
      .meta({ description: 'An array of conditions or nested condition groups to evaluate.' })
      .exactOptional(),
  })
  .meta({
    description: 'A group of conditions that any must be met. Can contain nested alls.',
    examples: [
      {
        any: [
          {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
        ],
      },
    ],
  })

export type ConditionGroupAnyMatch = z.infer<typeof ConditionGroupAnyMatchSchema>

export const ConditionGroupSchema = z
  .union([ConditionGroupAllMatchSchema, ConditionGroupAnyMatchSchema])
  .meta({
    description: 'A group of conditions to be evaluated.',
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  })

export type ConditionGroup = z.infer<typeof ConditionGroupSchema>

export const ReusableRequestSettingsSchema = z
  .object({
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the request. Only used for POST or PUT requests.',
        examples: ['{"key": "value"}'],
      })
      .exactOptional(),
    data_input_schema: z
      .any()
      .nullable()
      .meta({ description: 'A JSON schema for inputs the request accepts.' })
      .exactOptional(),
    data_input_values_str: z
      .string()
      .nullable()
      .meta({ description: 'A JSON string of input values for the request.' })
      .exactOptional(),
    headers: z
      .xor([
        z
          .string()
          .meta({
            description:
              'A template string that should resolve to a JSON object representing the headers.',
            examples: ['{{ data.request_headers }}'],
          }),
        z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'The key of the header.', examples: ['X-API-Key'] }),
              value: z
                .string()
                .meta({ description: 'The value of the header.', examples: ['1234567890'] }),
            }),
          )
          .meta({
            description:
              'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
          }),
      ])
      .meta({
        description:
          'The headers of the request. Can be a template string or a list of key-value pairs.',
        examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      })
      .exactOptional(),
    method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method of the request.', examples: ['post'] }),
    query_params: z
      .xor([
        z
          .string()
          .meta({
            description:
              'A template string that should resolve to a JSON object representing the query params.',
            examples: ['{{ data.request_query_params }}'],
          }),
        z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'The key of the query param.', examples: ['key'] }),
              value: z
                .string()
                .meta({ description: 'The value of the query param.', examples: ['value'] }),
            }),
          )
          .meta({
            description:
              'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            examples: [[{ key: 'key', value: 'value' }]],
          }),
      ])
      .meta({
        description:
          'The query params of the request. Can be a template string or a list of key-value pairs.',
        examples: [[{ key: 'key', value: 'value' }]],
      })
      .exactOptional(),
    response_path: z
      .string()
      .nullable()
      .meta({ description: 'A JSON path into the response that is merged into the workflow data.' })
      .exactOptional(),
    signing_key: z
      .string()
      .nullable()
      .meta({ description: 'The signing key used to sign the request.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the request.', examples: ['https://example.com'] })
      .exactOptional(),
  })
  .meta({
    description: 'The HTTP request a reusable request runs.',
    examples: [
      {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        response_path: null,
        signing_key: null,
        url: 'https://example.com',
      },
    ],
  })

export type ReusableRequestSettings = z.infer<typeof ReusableRequestSettingsSchema>

export const ReusableRequestSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .nullable()
      .meta({ description: 'Conditions that must be met before the request runs.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the reusable request was created.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An internal note about the reusable request.' })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the reusable request exists.' }),
    key: z
      .string()
      .meta({
        description:
          'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the reusable request.' })
      .exactOptional(),
    settings: ReusableRequestSettingsSchema,
    sha: z
      .string()
      .nullable()
      .meta({ description: 'The SHA hash of the reusable request.' })
      .exactOptional(),
    type: z
      .literal('http_fetch')
      .meta({
        description: 'The reusable request type. Only http_fetch is supported.',
        examples: ['http_fetch'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the reusable request was last updated.' }),
  })
  .meta({
    description: 'A reusable HTTP request that workflows can link to.',
    examples: [
      {
        created_at: '2021-01-01T00:00:00Z',
        description: 'Loads a user from the API.',
        environment: 'development',
        key: 'fetch-user',
        name: 'Fetch user',
        settings: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          response_path: null,
          signing_key: null,
          url: 'https://example.com',
        },
        sha: 'abc123',
        type: 'http_fetch',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type ReusableRequest = z.infer<typeof ReusableRequestSchema>

export const WrappedReusableRequestResponseSchema = z
  .object({ reusable_request: ReusableRequestSchema })
  .meta({
    description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
    examples: [
      {
        reusable_request: {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
          name: 'Fetch user',
          settings: {
            body: null,
            headers: [{ key: 'X-API-Key', value: '1234567890' }],
            method: 'get',
            query_params: [{ key: 'key', value: 'value' }],
            response_path: null,
            signing_key: null,
            url: 'https://example.com',
          },
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedReusableRequestResponse = z.infer<typeof WrappedReusableRequestResponseSchema>

export const PushTemplateSchema = z
  .object({
    settings: z
      .object({
        delivery_type: z
          .enum(['silent', 'content'])
          .meta({
            description:
              'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
            examples: ['content'],
          }),
        payload_overrides: z
          .string()
          .meta({
            description: 'A JSON object that overrides the payload sent to the push provider.',
            examples: ['{"name": "John"}'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
      }),
    text_body: z
      .string()
      .meta({ description: 'The body of the push notification.', examples: ['Hello, world!'] }),
    title: z
      .string()
      .meta({ description: 'The title of the push notification.', examples: ['Hello, world!'] }),
  })
  .meta({
    description: 'A push notification template.',
    examples: [
      {
        settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
        text_body: 'Hello, world!',
        title: 'Hello, world!',
      },
    ],
  })

export type PushTemplate = z.infer<typeof PushTemplateSchema>

export const TranslationCommitResourceMetadataSchema = z
  .object({
    locale_code: z
      .string()
      .meta({ description: 'The locale code of the translation.', examples: ['en'] }),
    namespace: z
      .string()
      .nullable()
      .meta({
        description: 'The namespace of the translation, or null if it has none.',
        examples: ['courses'],
      }),
    tenant: z
      .string()
      .nullable()
      .meta({
        description: "The tenant the translation is scoped to, or null if it isn't tenant-scoped.",
        examples: ['acme'],
      }),
  })
  .meta({
    description: 'Details about the translation a commit changed.',
    examples: [{ locale_code: 'en', namespace: 'courses', tenant: null }],
  })

export type TranslationCommitResourceMetadata = z.infer<
  typeof TranslationCommitResourceMetadataSchema
>

export const CommitResourceSchema = z
  .object({
    identifier: z.string().meta({ description: 'The unique identifier for the resource.' }),
    metadata: z
      .xor([TranslationCommitResourceMetadataSchema])
      .nullable()
      .meta({
        description:
          'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
      })
      .exactOptional(),
    type: z
      .enum([
        'audience',
        'email_layout',
        'guide',
        'message_type',
        'partial',
        'reusable_request',
        'translation',
        'workflow',
      ])
      .meta({ description: 'The type of the resource object.', examples: ['workflow'] }),
  })
  .meta({
    description: 'The resource object associated with the commit.',
    examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
  })

export type CommitResource = z.infer<typeof CommitResourceSchema>

export const MessageTypeBooleanFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .boolean()
          .meta({ description: 'The default value of the boolean field.', examples: [true] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the boolean field.' })
      .exactOptional(),
    type: z
      .literal('boolean')
      .meta({ description: 'The type of the field.', examples: ['boolean'] }),
  })
  .meta({
    description: 'A boolean field used in a message type.',
    examples: [
      {
        key: 'boolean_field',
        label: 'Boolean Field',
        settings: {
          default: false,
          description: 'A description of the boolean field',
          required: true,
        },
        type: 'boolean',
      },
    ],
  })

export type MessageTypeBooleanField = z.infer<typeof MessageTypeBooleanFieldSchema>

export const MessageTypeTextFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .nullable()
          .meta({
            description: 'The default value of the text field.',
            examples: ['A placeholder'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        max_length: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        min_length: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the text field.' })
      .exactOptional(),
    type: z.literal('text').meta({ description: 'The type of the field.', examples: ['text'] }),
  })
  .meta({
    description: 'A text field used in a message type.',
    examples: [
      {
        key: 'text_field',
        label: 'Text Field',
        settings: {
          description: 'A description of the text field',
          max_length: 100,
          min_length: 10,
          placeholder: 'A placeholder for the text field',
          required: true,
        },
        type: 'text',
      },
    ],
  })

export type MessageTypeTextField = z.infer<typeof MessageTypeTextFieldSchema>

export const MessageTypeButtonFieldSchema = z
  .object({
    action: MessageTypeTextFieldSchema,
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the button field.' })
      .exactOptional(),
    text: MessageTypeTextFieldSchema,
    type: z.literal('button').meta({ description: 'The type of the field.', examples: ['button'] }),
  })
  .meta({
    description: 'A button field used in a message type.',
    examples: [
      {
        action: {
          key: 'action',
          label: 'Button Action',
          settings: {
            description: 'A description of the text field in the button action',
            required: true,
          },
          type: 'text',
        },
        key: 'button_field',
        label: 'Button Field',
        settings: { description: 'A description of the button field', required: true },
        text: {
          key: 'text',
          label: 'Button Text',
          settings: {
            description: 'A description of the text field in the button',
            required: true,
          },
          type: 'text',
        },
        type: 'button',
      },
    ],
  })

export type MessageTypeButtonField = z.infer<typeof MessageTypeButtonFieldSchema>

export const MessageTypeColorFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .nullable()
          .meta({ description: 'The default hex color value.', examples: ['#FF0000'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the color field.' })
      .exactOptional(),
    type: z.literal('color').meta({ description: 'The type of the field.', examples: ['color'] }),
  })
  .meta({
    description:
      'A hex color field (#RGB or #RRGGBB) used in a message type or partial input schema.',
    examples: [
      {
        key: 'accent_color',
        label: 'Accent color',
        settings: {
          default: '#FF0000',
          description: 'A hex color for the accent',
          placeholder: '#000000',
          required: true,
        },
        type: 'color',
      },
    ],
  })

export type MessageTypeColorField = z.infer<typeof MessageTypeColorFieldSchema>

export const MessageTypeUrlFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .nullable()
          .meta({
            description: 'The default value of the URL field.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the url field.' })
      .exactOptional(),
    type: z.literal('url').meta({ description: 'The type of the field.', examples: ['url'] }),
  })
  .meta({
    description: 'A URL field used in a message type.',
    examples: [
      {
        key: 'url_field',
        label: 'URL Field',
        settings: {
          description: 'A description of the URL field',
          placeholder: 'A placeholder for the URL field',
          required: true,
        },
        type: 'url',
      },
    ],
  })

export type MessageTypeUrlField = z.infer<typeof MessageTypeUrlFieldSchema>

export const MessageTypeImageFieldSchema = z
  .object({
    action: MessageTypeTextFieldSchema,
    alt: MessageTypeTextFieldSchema,
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the image field.' })
      .exactOptional(),
    type: z.literal('image').meta({ description: 'The type of the field.', examples: ['image'] }),
    url: MessageTypeUrlFieldSchema,
  })
  .meta({
    description: 'An image field used in a message type.',
    examples: [
      {
        action: {
          key: 'action',
          label: 'Image Action',
          settings: {
            description: 'A link to open when the paywall image is clicked',
            placeholder: 'A placeholder for the image action',
            required: true,
          },
          type: 'text',
        },
        alt: {
          key: 'alt',
          label: 'Alt Text',
          settings: {
            description: 'A description of the paywall image',
            placeholder: 'A placeholder for the alt text',
            required: true,
          },
          type: 'text',
        },
        key: 'image_field',
        label: 'Paywall Image',
        settings: { description: 'An image to display in the paywall', required: true },
        type: 'image',
        url: {
          key: 'url',
          label: 'Image URL',
          settings: {
            description: 'The URL of the paywall image',
            placeholder: 'A placeholder for the image URL',
            required: true,
          },
          type: 'url',
        },
      },
    ],
  })

export type MessageTypeImageField = z.infer<typeof MessageTypeImageFieldSchema>

export const MessageTypeJsonFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .object({})
          .nullable()
          .meta({
            description: 'The default value of the JSON field.',
            examples: [{ key: 'value' }],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
        schema: z
          .object({})
          .nullable()
          .meta({
            description:
              'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
            examples: [{ properties: { key: { type: 'string' } } }],
          })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the json field.' })
      .exactOptional(),
    type: z.literal('json').meta({ description: 'The type of the field.', examples: ['json'] }),
  })
  .meta({
    description: 'A JSON field used in a message type.',
    examples: [
      {
        key: 'json_field',
        label: 'JSON Field',
        settings: {
          default: { key: 'value' },
          description: 'A description of the JSON field',
          placeholder: 'A placeholder for the JSON field',
          required: true,
          schema: { properties: { key: { type: 'string' } }, required: ['key'] },
        },
        type: 'json',
      },
    ],
  })

export type MessageTypeJsonField = z.infer<typeof MessageTypeJsonFieldSchema>

export const MessageTypeListFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .array(z.any())
          .nullable()
          .meta({
            description: 'The default value of the list field.',
            examples: [[{ answer: 'A notification platform', question: 'What is Knock?' }]],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        item_schema: z
          .object({})
          .nullable()
          .meta({
            description:
              'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
            examples: [
              {
                properties: { answer: { type: 'string' }, question: { type: 'string' } },
                type: 'object',
              },
            ],
          })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the list field.' })
      .exactOptional(),
    type: z.literal('list').meta({ description: 'The type of the field.', examples: ['list'] }),
  })
  .meta({
    description: 'A list field used in a message type.',
    examples: [
      {
        key: 'faqs',
        label: 'FAQs',
        settings: {
          default: [],
          description: 'Frequently asked questions',
          item_schema: {
            properties: { answer: { type: 'string' }, question: { type: 'string' } },
            required: ['question', 'answer'],
            type: 'object',
          },
          placeholder: null,
          required: true,
        },
        type: 'list',
      },
    ],
  })

export type MessageTypeListField = z.infer<typeof MessageTypeListFieldSchema>

export const MessageTypeMarkdownFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .meta({
            description: 'The default value of the markdown field.',
            examples: ['# Heading\n\nThis is **bold** and this is *italic*.'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the markdown field.' })
      .exactOptional(),
    type: z
      .literal('markdown')
      .meta({ description: 'The type of the field.', examples: ['markdown'] }),
  })
  .meta({
    description: 'A markdown field used in a message type.',
    examples: [
      {
        key: 'markdown_field',
        label: 'Markdown Field',
        settings: {
          default: '# Heading\n\nThis is **bold** and this is *italic*.',
          description: 'A description of the markdown field',
          placeholder: 'A placeholder for the markdown field',
          required: true,
        },
        type: 'markdown',
      },
    ],
  })

export type MessageTypeMarkdownField = z.infer<typeof MessageTypeMarkdownFieldSchema>

export const MessageTypeMultiSelectFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'The default values for the multi-select field.',
            examples: [['option1', 'option3']],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        options: z
          .array(
            z.object({
              label: z
                .string()
                .meta({ description: 'The display label for the option.', examples: ['Option 1'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'The value for the option.', examples: ['option1'] }),
            }),
          )
          .meta({ description: 'The available options for the multi-select field.' })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the multi_select field.' }),
    type: z
      .literal('multi_select')
      .meta({ description: 'The type of the field.', examples: ['multi_select'] }),
  })
  .meta({
    description: 'A multi-select field used in a message type.',
    examples: [
      {
        key: 'multi_select_field',
        label: 'Multi-Select Field',
        settings: {
          default: ['option1', 'option3'],
          description: 'A description of the multi-select field',
          options: [
            { label: 'Option 1', value: 'option1' },
            { label: 'Option 2', value: 'option2' },
            { label: 'Option 3', value: 'option3' },
          ],
          required: true,
        },
        type: 'multi_select',
      },
    ],
  })

export type MessageTypeMultiSelectField = z.infer<typeof MessageTypeMultiSelectFieldSchema>

export const MessageTypeNumberFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .number()
          .nullable()
          .meta({ description: 'The default numeric value.', examples: [42] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        max: z
          .number()
          .nullable()
          .meta({ description: 'Optional inclusive maximum allowed value.' })
          .exactOptional(),
        min: z
          .number()
          .nullable()
          .meta({ description: 'Optional inclusive minimum allowed value.' })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
        unit_label: z
          .string()
          .nullable()
          .meta({ description: 'Optional short label shown after the input (e.g. px, kg).' })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the number field.' })
      .exactOptional(),
    type: z.literal('number').meta({ description: 'The type of the field.', examples: ['number'] }),
  })
  .meta({
    description:
      'A numeric field used in a message type or partial input schema, with optional min/max bounds and a unit label for display.',
    examples: [
      {
        key: 'ship_number',
        label: 'Ship number',
        settings: {
          default: 42,
          description: 'Displayed next to the hull ID',
          max: 999999,
          min: 0,
          placeholder: '0',
          required: true,
          unit_label: 'TEU',
        },
        type: 'number',
      },
    ],
  })

export type MessageTypeNumberField = z.infer<typeof MessageTypeNumberFieldSchema>

export const MessageTypeSelectFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .nullable()
          .meta({ description: 'The default value for the select field.', examples: ['option1'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        options: z
          .array(
            z.object({
              label: z
                .string()
                .meta({ description: 'The display label for the option.', examples: ['Option 1'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'The value for the option.', examples: ['option1'] }),
            }),
          )
          .meta({ description: 'The available options for the select field.' })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the select field.' }),
    type: z.literal('select').meta({ description: 'The type of the field.', examples: ['select'] }),
  })
  .meta({
    description: 'A select field used in a message type.',
    examples: [
      {
        key: 'select_field',
        label: 'Select Field',
        settings: {
          default: 'option1',
          description: 'A description of the select field',
          options: [
            { label: 'Option 1', value: 'option1' },
            { label: 'Option 2', value: 'option2' },
            { label: 'Option 3', value: 'option3' },
          ],
          required: true,
        },
        type: 'select',
      },
    ],
  })

export type MessageTypeSelectField = z.infer<typeof MessageTypeSelectFieldSchema>

export const MessageTypeTextareaFieldSchema = z
  .object({
    key: z.string().meta({ description: 'The unique key of the field.', examples: ['key'] }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label of the field.', examples: ['Label'] }),
    settings: z
      .object({
        default: z
          .string()
          .nullable()
          .meta({
            description: 'The default value of the textarea field.',
            examples: ['A placeholder'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A description of the field, used in the UI as a hint text.'] })
          .exactOptional(),
        max_length: z
          .int()
          .meta({ examples: [1000] })
          .exactOptional(),
        min_length: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
        placeholder: z
          .string()
          .nullable()
          .meta({ examples: ['A placeholder for the field.'] })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field is required.', examples: [true] })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the textarea field.' })
      .exactOptional(),
    type: z
      .literal('textarea')
      .meta({ description: 'The type of the field.', examples: ['textarea'] }),
  })
  .meta({
    description: 'A textarea field used in a message type.',
    examples: [
      {
        key: 'textarea_field',
        label: 'Textarea Field',
        settings: {
          description: 'A description of the textarea field',
          max_length: 1000,
          min_length: 10,
          placeholder: 'A placeholder for the textarea field',
          required: true,
        },
        type: 'textarea',
      },
    ],
  })

export type MessageTypeTextareaField = z.infer<typeof MessageTypeTextareaFieldSchema>

export const PartialRequestSchema = z
  .object({
    content: z.string().meta({ description: 'The partial content.' }),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    icon_name: z
      .string()
      .meta({ description: 'The name of the icon to be used in the visual editor.' })
      .exactOptional(),
    input_schema: z
      .array(
        z.union([
          MessageTypeBooleanFieldSchema,
          MessageTypeButtonFieldSchema,
          MessageTypeColorFieldSchema,
          MessageTypeImageFieldSchema,
          MessageTypeJsonFieldSchema,
          MessageTypeListFieldSchema,
          MessageTypeMarkdownFieldSchema,
          MessageTypeMultiSelectFieldSchema,
          MessageTypeNumberFieldSchema,
          MessageTypeSelectFieldSchema,
          MessageTypeTextFieldSchema,
          MessageTypeTextareaFieldSchema,
          MessageTypeUrlFieldSchema,
        ]),
      )
      .meta({ description: 'The field types available for the partial.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A name for the partial. Must be at maximum 255 characters in length.',
      }),
    type: z
      .enum(['html', 'text', 'json', 'markdown'])
      .meta({ description: "The partial type. One of 'html', 'json', 'markdown', 'text'." }),
    visual_block_enabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A partial object with attributes to update or create a partial.',
    examples: [
      {
        content: '<p>Hello, world!</p>',
        description: 'This is a test partial',
        input_schema: [
          {
            key: 'text_field',
            label: 'My text field',
            settings: {
              description: 'A description of the text field',
              max_length: 100,
              min_length: 10,
              required: true,
            },
            type: 'text',
          },
        ],
        name: 'My Partial',
        type: 'html',
        visual_block_enabled: true,
      },
    ],
  })

export type PartialRequest = z.infer<typeof PartialRequestSchema>

export const RecipientReferenceSchema = z
  .xor([
    z.string().meta({ description: 'A user ID.', examples: ['user_1'] }),
    z
      .object({
        collection: z.string().meta({ description: 'The collection of the object.' }),
        id: z.string().meta({ description: 'The ID of the object.' }),
      })
      .meta({
        description: 'An object reference.',
        examples: [{ collection: 'projects', id: 'project_1' }],
      }),
  ])
  .meta({
    description:
      'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
    examples: [{ collection: 'projects', id: 'project_1' }],
  })

export type RecipientReference = z.infer<typeof RecipientReferenceSchema>

export const BrandingOverridesSchema = z
  .strictObject({
    dark_icon_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL for a dark mode icon override.' })
      .exactOptional(),
    dark_logo_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL for a dark mode logo override.' })
      .exactOptional(),
    dark_primary_color: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({ description: 'The dark mode primary brand color in hex format.' })
      .exactOptional(),
    dark_primary_color_contrast: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({
        description: 'The dark mode contrast color for the primary brand color in hex format.',
      })
      .exactOptional(),
    icon_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL for a light mode icon override.' })
      .exactOptional(),
    logo_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL for a light mode logo override.' })
      .exactOptional(),
    primary_color: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({ description: 'The light mode primary brand color in hex format.' })
      .exactOptional(),
    primary_color_contrast: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({
        description: 'The light mode contrast color for the primary brand color in hex format.',
      })
      .exactOptional(),
    primary_text_color: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({ description: 'The light mode primary text color in hex format.' })
      .exactOptional(),
    secondary_text_color: z
      .string()
      .regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .nullable()
      .meta({ description: 'The light mode secondary text color in hex format.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Overrides to apply against account branding variables in an email layout, including dark mode-specific values.',
    examples: [
      {
        dark_icon_url: 'https://cdn.example.com/icon-dark.png',
        dark_logo_url: 'https://cdn.example.com/logo-dark.png',
        dark_primary_color: '#1A1A2E',
        dark_primary_color_contrast: '#FFFFFF',
        icon_url: 'https://cdn.example.com/icon-light.png',
        logo_url: 'https://cdn.example.com/logo-light.png',
        primary_color: '#4F46E5',
        primary_color_contrast: '#FFFFFF',
        primary_text_color: '#111827',
        secondary_text_color: '#6B7280',
      },
    ],
  })

export type BrandingOverrides = z.infer<typeof BrandingOverridesSchema>

export const EmailLayoutRequestSchema = z
  .object({
    branding_overrides: BrandingOverridesSchema.exactOptional(),
    footer_links: z
      .array(
        z.object({
          text: z.string().meta({ description: 'The text to display as the link.' }),
          url: z.string().meta({ description: 'The URL to link to.' }),
        }),
      )
      .meta({
        description: 'A list of one or more items to show in the footer of the email layout.',
      })
      .exactOptional(),
    html_layout: z
      .string()
      .meta({ description: 'The complete HTML or MJML content of the email layout.' }),
    is_mjml: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The friendly name of this email layout.' }),
    text_layout: z
      .string()
      .meta({ description: 'The complete plain text content of the email layout.' }),
  })
  .meta({
    description: 'A request to update or create an email layout.',
    examples: [
      {
        branding_overrides: {
          dark_logo_url: 'https://cdn.example.com/logo-dark.png',
          dark_primary_color: '#1A1A2E',
          dark_primary_color_contrast: '#FFFFFF',
          primary_color: '#4F46E5',
          primary_color_contrast: '#FFFFFF',
        },
        footer_links: [{ text: 'Example', url: 'http://example.com' }],
        html_layout: '<html><body>Hello, world!</body></html>',
        name: 'Transactional',
        text_layout: 'Hello, world!',
      },
    ],
  })

export type EmailLayoutRequest = z.infer<typeof EmailLayoutRequestSchema>

export const PreviewEmailLayoutRequestSchema = z
  .object({
    actor: z
      .union([RecipientReferenceSchema, z.any().nullable()])
      .meta({ description: 'The actor to reference in the preview.' })
      .exactOptional(),
    data: z
      .any()
      .meta({ description: 'The data to pass to the layout for rendering.' })
      .exactOptional(),
    email_layout: EmailLayoutRequestSchema,
    recipient: RecipientReferenceSchema,
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The tenant to associate with the preview. Must not contain whitespace.',
      })
      .exactOptional(),
    workflow: z
      .object({
        categories: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Workflow categories.' })
          .exactOptional(),
        key: z.string().meta({ description: 'The workflow key.' }),
      })
      .nullable()
      .meta({
        description:
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to preview an email layout, without requiring a layout to be persisted within Knock.',
    examples: [
      {
        data: { order_id: 123 },
        email_layout: {
          html_layout: '<html><body>Hello {{ recipient.name }}! {{ content }}</body></html>',
          name: 'Transactional',
          text_layout: 'Hello {{ recipient.name }}! {{ content }}',
        },
        recipient: 'user_123',
      },
    ],
  })

export type PreviewEmailLayoutRequest = z.infer<typeof PreviewEmailLayoutRequestSchema>

export const AssetUploadRequestSchema = z
  .object({
    content_length: z
      .int()
      .min(1)
      .max(5000000)
      .meta({
        description:
          'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
      }),
    filename: z
      .string()
      .nullable()
      .meta({
        description:
          'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
      })
      .exactOptional(),
    mime_type: z
      .string()
      .meta({
        description: 'The MIME type of the file. One of image/jpeg, image/png, or image/gif.',
        examples: ['image/png'],
      }),
  })
  .meta({
    description: 'A request for a time-limited URL the client uses to upload an asset file.',
    examples: [{ content_length: 20480, filename: 'logo.png', mime_type: 'image/png' }],
  })

export type AssetUploadRequest = z.infer<typeof AssetUploadRequestSchema>

export const ChannelProviderSettingSchema = z
  .object({
    default: z
      .any()
      .nullable()
      .meta({
        description:
          "The value the setting takes when a channel doesn't set it, or null when it has no default.",
      }),
    enum: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The values the setting accepts, or null when it accepts any value.' }),
    name: z.string().meta({ description: "The setting's key in a channel's provider settings." }),
    required: z
      .boolean()
      .meta({ description: 'Whether the provider always requires the setting.' }),
    secret: z
      .boolean()
      .meta({
        description:
          'Whether the setting is a secret. Secret values are write-only and never returned.',
      }),
    type: z
      .enum(['string', 'boolean', 'integer', 'number', 'object', 'array'])
      .meta({ description: "The JSON type of the setting's value." }),
  })
  .meta({
    description: "A setting a channel provider takes in a channel's environment settings.",
    examples: [
      {
        default: null,
        enum: ['us', 'eu'],
        name: 'region',
        required: true,
        secret: false,
        type: 'string',
      },
    ],
  })

export type ChannelProviderSetting = z.infer<typeof ChannelProviderSettingSchema>

export const ChannelProviderSchema = z
  .object({
    channel_type: z
      .enum(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'])
      .meta({ description: 'The type of channel the provider sends messages through.' }),
    id: z.string().meta({ description: "The provider's id, used as a channel's `provider`." }),
    name: z.string().meta({ description: "The provider's display name." }),
    settings: z
      .array(ChannelProviderSettingSchema)
      .meta({
        description: "The settings the provider takes in a channel's environment settings.",
      }),
  })
  .meta({
    description: 'A channel provider, with the settings it takes.',
    examples: [
      {
        channel_type: 'email',
        id: 'email_mailgun',
        name: 'Mailgun',
        settings: [
          {
            default: null,
            enum: null,
            name: 'api_key',
            required: true,
            secret: true,
            type: 'string',
          },
          {
            default: null,
            enum: null,
            name: 'domain',
            required: true,
            secret: false,
            type: 'string',
          },
          {
            default: null,
            enum: ['us', 'eu'],
            name: 'region',
            required: true,
            secret: false,
            type: 'string',
          },
          {
            default: false,
            enum: null,
            name: 'open_tracking',
            required: false,
            secret: false,
            type: 'boolean',
          },
          {
            default: false,
            enum: null,
            name: 'link_tracking',
            required: false,
            secret: false,
            type: 'boolean',
          },
        ],
      },
    ],
  })

export type ChannelProvider = z.infer<typeof ChannelProviderSchema>

export const ChannelProvidersResponseSchema = z
  .object({ entries: z.array(ChannelProviderSchema).meta({ description: 'Channel providers.' }) })
  .meta({
    description: 'Channel providers available for creating channels.',
    examples: [
      {
        entries: [
          {
            channel_type: 'email',
            id: 'email_sendgrid',
            name: 'SendGrid',
            settings: [
              {
                default: null,
                enum: null,
                name: 'api_key',
                required: true,
                secret: true,
                type: 'string',
              },
            ],
          },
        ],
      },
    ],
  })

export type ChannelProvidersResponse = z.infer<typeof ChannelProvidersResponseSchema>

export const AuditLogSchema = z
  .object({
    action: z
      .string()
      .meta({
        description: 'The action that was performed, such as `workflow.updated` or `seat.removed`.',
        examples: ['workflow.updated'],
      }),
    actor: z
      .object({
        email: z.string().meta({ description: 'The email address of the user.' }),
        id: z.uuid().meta({ description: 'The unique identifier for the user.' }),
        name: z.string().nullable().meta({ description: 'The name of the user.' }).exactOptional(),
      })
      .nullable()
      .meta({
        description: 'The Knock user who performed the action.',
        examples: [
          {
            email: 'ada@example.com',
            id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
            name: 'Ada Lovelace',
          },
        ],
      }),
    agent_session_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The agent session that performed the action, when the source is an agent.',
      }),
    environment: z
      .string()
      .nullable()
      .meta({
        description:
          'The slug of the environment or branch where the action happened. Null for account-level actions.',
        examples: ['development'],
      }),
    id: z.uuid().meta({ description: 'The unique identifier for the audit log entry.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the action happened.' }),
    ip_address: z
      .string()
      .nullable()
      .meta({ description: 'The IP address of the request that performed the action.' }),
    location: z
      .object({
        city: z.string().nullable().meta({ description: 'The city.' }).exactOptional(),
        country_code: z
          .string()
          .nullable()
          .meta({ description: 'The country code.' })
          .exactOptional(),
        region_code: z
          .string()
          .nullable()
          .meta({ description: 'The region code.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: 'The location derived from the request IP address.',
        examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
      }),
    project_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The project the action belongs to. Null for account-level actions.' }),
    request_id: z
      .string()
      .nullable()
      .meta({ description: 'The id of the request that performed the action.' }),
    request_source: z
      .enum(['dashboard', 'mapi', 'agent'])
      .nullable()
      .meta({ description: 'Where the action originated.' }),
    resource: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'The stored id of the resource. External user and object ids are not UUIDs.',
          }),
        identifier: z
          .string()
          .nullable()
          .meta({
            description:
              'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
            examples: ['welcome'],
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The type of the resource.', examples: ['workflow'] }),
      })
      .meta({
        description:
          'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
        examples: [
          { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
        ],
      }),
  })
  .meta({
    description:
      'An account audit log entry. Commit rows are returned by the commits endpoint. The entry does not include the stored change diff.',
    examples: [
      {
        action: 'workflow.updated',
        actor: {
          email: 'ada@example.com',
          id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
          name: 'Ada Lovelace',
        },
        agent_session_id: null,
        environment: 'development',
        id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
        inserted_at: '2026-10-15T18:04:00Z',
        ip_address: '203.0.113.10',
        location: { city: 'New York', country_code: 'US', region_code: 'NY' },
        project_id: '11111111-2222-3333-4444-555555555555',
        request_id: 'req_01HZX',
        request_source: 'dashboard',
        resource: {
          id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
          identifier: 'welcome',
          type: 'workflow',
        },
      },
    ],
  })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const RequestTemplateHeadersSchema = z
  .xor([
    z
      .string()
      .meta({
        description:
          'A template string that should resolve to a JSON object representing the headers.',
        examples: ['{{ data.request_headers }}'],
      }),
    z
      .array(
        z.object({
          key: z.string().meta({ description: 'The key of the header.', examples: ['X-API-Key'] }),
          value: z
            .string()
            .meta({ description: 'The value of the header.', examples: ['1234567890'] }),
        }),
      )
      .meta({
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      }),
  ])
  .meta({
    description:
      'The headers of the request. Can be a template string or a list of key-value pairs.',
    examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
  })

export type RequestTemplateHeaders = z.infer<typeof RequestTemplateHeadersSchema>

export const SendWindowSchema = z
  .object({
    day: z
      .enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])
      .meta({ description: 'The day of the week.' }),
    from: z
      .string()
      .nullable()
      .meta({ description: 'The start time of the send window.', examples: ['09:00'] })
      .exactOptional(),
    type: z
      .enum(['send', 'do_not_send'])
      .meta({ description: 'The type of send window.', examples: ['send'] }),
    until: z
      .string()
      .nullable()
      .meta({ description: 'The end time of the send window.', examples: ['17:00'] })
      .exactOptional(),
  })
  .meta({
    description: 'A send window time for a notification. Describes a single day.',
    examples: [{ day: 'monday', from: '09:00', type: 'send', until: '17:00' }],
  })

export type SendWindow = z.infer<typeof SendWindowSchema>

export const WebhookTemplateSchema = z
  .object({
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the request. Only used for POST or PUT requests.',
        examples: ['{"key": "value"}'],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          key: z.string().meta({ description: 'The key of the header.', examples: ['X-API-Key'] }),
          value: z
            .string()
            .meta({ description: 'The value of the header.', examples: ['1234567890'] }),
        }),
      )
      .meta({
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
      })
      .exactOptional(),
    method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method of the webhook.', examples: ['post'] }),
    query_params: z
      .array(
        z.object({
          key: z.string().meta({ description: 'The key of the query param.', examples: ['key'] }),
          value: z
            .string()
            .meta({ description: 'The value of the query param.', examples: ['value'] }),
        }),
      )
      .meta({
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the webhook.', examples: ['https://example.com'] }),
  })
  .meta({
    description:
      'A webhook template. By default, a webhook step will use the request settings you configured in your webhook channel. You can override this as you see fit on a per-step basis.',
    examples: [
      {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
    ],
  })

export type WebhookTemplate = z.infer<typeof WebhookTemplateSchema>

export const WorkflowWebhookStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_type: z
      .literal('http')
      .meta({
        description: 'The type of the channel step. Always `http` for webhook steps.',
        examples: ['http'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: WebhookTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'A webhook step within a workflow to send an HTTP request to a generic channel. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'pagerduty',
        channel_type: 'http',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'Webhook channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          url: 'https://example.com',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowWebhookStep = z.infer<typeof WorkflowWebhookStepSchema>

export const InAppFeedTemplateSchema = z
  .object({
    action_buttons: z
      .array(
        z
          .object({
            action: z
              .string()
              .meta({ description: 'The URI for this action.', examples: ['https://example.com'] }),
            label: z
              .string()
              .meta({ description: 'The label of the action button.', examples: ['Button 1'] }),
          })
          .meta({ description: 'A single-action button to be rendered in an in-app feed cell.' }),
      )
      .meta({ description: 'The action buttons of the in-app feed message.' })
      .exactOptional(),
    action_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    markdown_body: z
      .string()
      .meta({ description: 'The markdown body of the in-app feed.', examples: ['Hello, world!'] }),
  })
  .meta({
    description: 'An in-app feed template.',
    examples: [
      {
        action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
        action_url: 'https://example.com',
        markdown_body: 'Hello, world!',
      },
    ],
  })

export type InAppFeedTemplate = z.infer<typeof InAppFeedTemplateSchema>

export const WorkflowInAppFeedStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_overrides: z
      .union([InAppFeedChannelSettingsSchema, z.any().nullable()])
      .meta({ description: 'A map of channel overrides for the channel step.' })
      .exactOptional(),
    channel_type: z
      .literal('in_app_feed')
      .meta({
        description: 'The type of the channel step. Always `in_app_feed` for in-app feed steps.',
        examples: ['in_app_feed'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: InAppFeedTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'An in-app feed step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'knock-in-app',
        channel_overrides: null,
        channel_type: 'in_app_feed',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'In-app feed channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
          action_url: 'https://example.com',
          markdown_body: 'Hello, world!',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowInAppFeedStep = z.infer<typeof WorkflowInAppFeedStepSchema>

export const WorkflowInAppGuideStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_type: z
      .literal('in_app_guide')
      .meta({
        description: 'The type of the channel step. Always `in_app_guide` for in-app guide steps.',
        examples: ['in_app_guide'],
      }),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    guide_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
        examples: ['onboarding'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'An in-app guide step within a workflow. References a guide that will be shown to recipients who execute this step. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'in-app-guide',
        channel_type: 'in_app_guide',
        conditions: null,
        description: 'Show the onboarding guide to recipients who execute this step',
        guide_key: 'onboarding',
        name: 'In-app guide step',
        ref: 'in_app_guide_step',
        send_windows: null,
        type: 'channel',
      },
    ],
  })

export type WorkflowInAppGuideStep = z.infer<typeof WorkflowInAppGuideStepSchema>

export const ChatChannelSettingsSchema = z
  .object({
    email_based_user_id_resolution: z
      .boolean()
      .meta({
        description:
          "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
        examples: [true],
      })
      .exactOptional(),
    link_tracking: z
      .boolean()
      .meta({
        description: 'Whether to track link clicks on chat notifications.',
        examples: [true],
      })
      .exactOptional(),
    link_tracking_uses_short_links: z
      .boolean()
      .meta({
        description:
          'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Chat channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [
      {
        email_based_user_id_resolution: true,
        link_tracking: true,
        link_tracking_uses_short_links: true,
      },
    ],
  })

export type ChatChannelSettings = z.infer<typeof ChatChannelSettingsSchema>

export const ChatTemplateSchema = z
  .object({
    json_body: z
      .string()
      .nullable()
      .meta({
        description:
          'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
        examples: ['{"type": "text", "text": "Hello, world!"}'],
      })
      .exactOptional(),
    markdown_body: z
      .string()
      .meta({
        description: 'The markdown body of the chat template.',
        examples: ['Hello, world!'],
      }),
    summary: z
      .string()
      .meta({
        description:
          'The summary of the chat template. Used by some chat apps in their push notifications.',
        examples: ['Hello, world!'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A chat template.',
    examples: [{ json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' }],
  })

export type ChatTemplate = z.infer<typeof ChatTemplateSchema>

export const WorkflowChatStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_overrides: z
      .union([ChatChannelSettingsSchema, z.any().nullable()])
      .meta({ description: 'A map of channel overrides for the channel step.' })
      .exactOptional(),
    channel_type: z
      .literal('chat')
      .meta({
        description: 'The type of the channel step. Always `chat` for chat steps.',
        examples: ['chat'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: ChatTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'A chat step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'slack',
        channel_overrides: null,
        channel_type: 'chat',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'Chat channel step',
        ref: 'channel_step',
        send_windows: null,
        template: { json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' },
        type: 'channel',
      },
    ],
  })

export type WorkflowChatStep = z.infer<typeof WorkflowChatStepSchema>

export const SmsTemplateSchema = z
  .object({
    settings: z
      .union([
        z
          .object({
            payload_overrides: z
              .string()
              .nullable()
              .meta({
                description: 'A JSON object that overrides the payload sent to the SMS provider.',
                examples: ['{"name": "John"}'],
              })
              .exactOptional(),
            to_number: z
              .string()
              .nullable()
              .meta({
                description:
                  'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
                examples: ['+1234567890'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
          }),
        z.any().nullable(),
      ])
      .meta({ description: 'The settings for the SMS template. Can be omitted.' })
      .exactOptional(),
    text_body: z
      .string()
      .meta({ description: 'The message of the SMS.', examples: ['Hello, world!'] }),
  })
  .meta({
    description: 'An SMS template.',
    examples: [
      {
        settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
        text_body: 'Hello, world!',
      },
    ],
  })

export type SmsTemplate = z.infer<typeof SmsTemplateSchema>

export const WorkflowSmsStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_overrides: z
      .union([SmsChannelSettingsSchema, z.any().nullable()])
      .meta({ description: 'A map of channel overrides for the channel step.' })
      .exactOptional(),
    channel_type: z
      .literal('sms')
      .meta({
        description: 'The type of the channel step. Always `sms` for SMS steps.',
        examples: ['sms'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: SmsTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'A SMS step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'twilio',
        channel_overrides: null,
        channel_type: 'sms',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'SMS channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
          text_body: 'Hello, world!',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowSmsStep = z.infer<typeof WorkflowSmsStepSchema>

export const PushChannelSettingsSchema = z
  .object({
    token_deregistration: z
      .boolean()
      .meta({
        description:
          'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Push channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ token_deregistration: true }],
  })

export type PushChannelSettings = z.infer<typeof PushChannelSettingsSchema>

export const WorkflowPushStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_overrides: z
      .union([PushChannelSettingsSchema, z.any().nullable()])
      .meta({ description: 'A map of channel overrides for the channel step.' })
      .exactOptional(),
    channel_type: z
      .literal('push')
      .meta({
        description: 'The type of the channel step. Always `push` for push steps.',
        examples: ['push'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: PushTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'A push step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'apns',
        channel_overrides: null,
        channel_type: 'push',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'Push channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
          text_body: 'Hello, world!',
          title: 'Hello, world!',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowPushStep = z.infer<typeof WorkflowPushStepSchema>

export const EmailChannelSettingsSchema = z
  .object({
    bcc_address: z
      .string()
      .nullable()
      .meta({
        description: 'The BCC address on email notifications. Supports liquid.',
        examples: ['hello@example.com'],
      })
      .exactOptional(),
    cc_address: z
      .string()
      .nullable()
      .meta({
        description: 'The CC address on email notifications. Supports liquid.',
        examples: ['hello@example.com'],
      })
      .exactOptional(),
    from_address: z
      .string()
      .nullable()
      .meta({
        description: 'The email address from which this channel will send. Supports liquid.',
        examples: ['hello@example.com'],
      })
      .exactOptional(),
    from_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name from which this channel will send. Supports liquid.',
        examples: ['John Doe'],
      })
      .exactOptional(),
    json_overrides: z
      .string()
      .nullable()
      .meta({
        description:
          'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
        examples: ['{"some_override": true}'],
      })
      .exactOptional(),
    link_tracking: z
      .boolean()
      .meta({
        description: 'Whether to track link clicks on email notifications.',
        examples: [true],
      })
      .exactOptional(),
    open_tracking: z
      .boolean()
      .meta({ description: 'Whether to track opens on email notifications.', examples: [true] })
      .exactOptional(),
    reply_to_address: z
      .string()
      .nullable()
      .meta({
        description: 'The Reply-to address on email notifications. Supports liquid.',
        examples: ['hello@example.com'],
      })
      .exactOptional(),
    to_address: z
      .string()
      .meta({
        description:
          'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
        examples: ['hello@example.com'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Email channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [
      {
        bcc_address: null,
        cc_address: null,
        from_address: 'hello@example.com',
        from_name: 'John Doe',
        json_overrides: '{"some_override": true}',
        link_tracking: true,
        open_tracking: true,
        reply_to_address: null,
        to_address: 'hello@example.com',
      },
    ],
  })

export type EmailChannelSettings = z.infer<typeof EmailChannelSettingsSchema>

export const EmailButtonSetBlockButtonSchema = z
  .object({
    action: z.string().meta({ description: 'The action of the button.' }),
    label: z.string().meta({ description: 'The label of the button.' }),
    size_attrs: z
      .object({
        is_fullwidth: z
          .boolean()
          .meta({ description: 'Whether the button is full width.' })
          .exactOptional(),
        size: z
          .enum(['sm', 'md', 'lg'])
          .meta({ description: 'The size of the button.' })
          .exactOptional(),
      })
      .meta({ description: 'The size attributes of the button.' })
      .exactOptional(),
    style_attrs: z
      .object({
        background_color: z
          .string()
          .meta({ description: 'The background color of the button.' })
          .exactOptional(),
        border_color: z
          .string()
          .meta({ description: 'The border color of the button.' })
          .exactOptional(),
        border_radius: z
          .int()
          .meta({ description: 'The border radius of the button.' })
          .exactOptional(),
        border_width: z
          .int()
          .meta({ description: 'The border width of the button.' })
          .exactOptional(),
        text_color: z
          .string()
          .meta({ description: 'The text color of the button.' })
          .exactOptional(),
      })
      .meta({ description: 'The style attributes of the button.' })
      .exactOptional(),
    variant: z
      .enum(['solid', 'outline'])
      .meta({ description: 'The variant of the button.', examples: ['solid'] }),
  })
  .meta({
    description: 'A button in a button set block.',
    examples: [
      {
        action: 'https://example.com/button-action',
        label: 'Click me',
        size_attrs: { is_fullwidth: false, size: 'sm' },
        style_attrs: {
          background_color: '#000000',
          border_color: '#000000',
          border_radius: 6,
          border_width: 1,
          text_color: '#FFFFFF',
        },
        variant: 'solid',
      },
    ],
  })

export type EmailButtonSetBlockButton = z.infer<typeof EmailButtonSetBlockButtonSchema>

export const EmailButtonSetBlockSchema = z
  .object({
    buttons: z
      .array(EmailButtonSetBlockButtonSchema)
      .meta({ description: 'A list of buttons in the button set.' }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    layout_attrs: z
      .object({
        column_gap: z.int().meta({ description: 'The column_gap layout attribute of the block.' }),
        horizontal_align: z
          .enum(['left', 'center', 'right'])
          .meta({ description: 'The horizontal alignment of the block.' }),
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    type: z
      .literal('button_set')
      .meta({ description: 'The type of the block.', examples: ['button_set'] }),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A button set block in an email template.',
    examples: [
      {
        buttons: [
          {
            action: 'https://example.com/button-action',
            label: 'Click me',
            size_attrs: { is_fullwidth: false, size: 'sm' },
            style_attrs: {
              background_color: '#000000',
              border_color: '#000000',
              border_radius: 6,
              border_width: 1,
              text_color: '#FFFFFF',
            },
            variant: 'solid',
          },
        ],
        layout_attrs: {
          column_gap: 8,
          horizontal_align: 'left',
          padding_bottom: 8,
          padding_left: 4,
          padding_right: 4,
          padding_top: 8,
        },
        type: 'button_set',
      },
    ],
  })

export type EmailButtonSetBlock = z.infer<typeof EmailButtonSetBlockSchema>

export const EmailDividerBlockSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    layout_attrs: z
      .object({
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    type: z
      .literal('divider')
      .meta({ description: 'The type of the block.', examples: ['divider'] }),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A divider block in an email template.',
    examples: [
      {
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'divider',
      },
    ],
  })

export type EmailDividerBlock = z.infer<typeof EmailDividerBlockSchema>

export const EmailHtmlBlockSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    layout_attrs: z
      .object({
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    type: z.literal('html').meta({ description: 'The type of the block.', examples: ['html'] }),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An HTML block in an email template.',
    examples: [
      {
        content: '<p>Hello, world!</p>',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'html',
      },
    ],
  })

export type EmailHtmlBlock = z.infer<typeof EmailHtmlBlockSchema>

export const EmailImageBlockSchema = z
  .object({
    action: z
      .string()
      .nullable()
      .meta({ description: 'Optional action URL for the image.' })
      .exactOptional(),
    alt: z.string().nullable().meta({ description: 'Alt text for the image.' }).exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    layout_attrs: z
      .object({
        horizontal_align: z
          .enum(['left', 'center', 'right'])
          .meta({ description: 'The horizontal alignment of the block.' }),
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    style_attrs: z
      .object({
        width: z
          .string()
          .meta({ description: 'The width of the image.', examples: ['100%'] })
          .exactOptional(),
      })
      .meta({ description: 'The style attributes of the image.' })
      .exactOptional(),
    type: z.literal('image').meta({ description: 'The type of the block.', examples: ['image'] }),
    url: z.url().meta({ description: 'The URL of the image to display.' }),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An image block in an email template.',
    examples: [
      {
        alt: 'Example image',
        layout_attrs: {
          horizontal_align: 'center',
          padding_bottom: 4,
          padding_left: 0,
          padding_right: 0,
          padding_top: 4,
        },
        style_attrs: { width: '25%' },
        type: 'image',
        url: 'https://example.com/image.jpg',
      },
    ],
  })

export type EmailImageBlock = z.infer<typeof EmailImageBlockSchema>

export const EmailMarkdownBlockSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    layout_attrs: z
      .object({
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    type: z
      .literal('markdown')
      .meta({ description: 'The type of the block.', examples: ['markdown'] }),
    variant: z
      .literal('default')
      .meta({ description: 'The flavor of markdown to use for the block.', examples: ['default'] })
      .exactOptional(),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A markdown block in an email template.',
    examples: [
      {
        content: '# Hello, world!',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'markdown',
      },
    ],
  })

export type EmailMarkdownBlock = z.infer<typeof EmailMarkdownBlockSchema>

export const EmailPartialBlockSchema = z
  .object({
    attrs: z.any().meta({ description: 'The attributes to pass to the partial block.' }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the partial block to invoke.' }),
    layout_attrs: z
      .object({
        padding_bottom: z
          .int()
          .meta({ description: 'The padding_bottom layout attribute of the block.' }),
        padding_left: z
          .int()
          .meta({ description: 'The padding_left layout attribute of the block.' }),
        padding_right: z
          .int()
          .meta({ description: 'The padding_right layout attribute of the block.' }),
        padding_top: z
          .int()
          .meta({ description: 'The padding_top layout attribute of the block.' }),
      })
      .meta({ description: 'The layout attributes of the block.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the partial block.' }),
    type: z
      .literal('partial')
      .meta({ description: 'The type of the block.', examples: ['partial'] }),
    version: z
      .int()
      .meta({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A partial block in an email template, used to render a reusable partial component.',
    examples: [
      {
        attrs: { foo: 'bar' },
        key: 'my_partial',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        name: 'my_partial',
        type: 'partial',
      },
    ],
  })

export type EmailPartialBlock = z.infer<typeof EmailPartialBlockSchema>

export const EmailVisualBlocksSchema = z
  .array(
    z.union([
      EmailButtonSetBlockSchema,
      EmailDividerBlockSchema,
      EmailHtmlBlockSchema,
      EmailImageBlockSchema,
      EmailMarkdownBlockSchema,
      EmailPartialBlockSchema,
    ]),
  )
  .meta({
    description: 'The visual blocks that make up the email template.',
    examples: [
      [
        {
          content:
            '# Hello, {{ recipient.name }}!\n\nWelcome to **{{ vars.app_name }}**. [Get started here]({{ data.sign_in_url }}).',
          type: 'markdown',
        },
        {
          content:
            "<p>Hello, {{ recipient.name }}!</p><p>Welcome to <strong>{{ vars.app_name }}</strong>. <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
          type: 'html',
        },
        { type: 'divider' },
        { attrs: { foo: 'bar' }, key: 'my-partial', name: 'My partial', type: 'partial' },
        { type: 'image', url: 'https://example.com/image.png' },
        {
          buttons: [
            {
              action: 'https://example.com/button-action',
              label: 'Click me',
              type: 'button',
              variant: 'solid',
            },
          ],
          type: 'button_set',
        },
      ],
    ],
  })

export type EmailVisualBlocks = z.infer<typeof EmailVisualBlocksSchema>

export const EmailTemplateSchema = z
  .object({
    html_body: z
      .string()
      .nullable()
      .meta({
        description:
          'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
        examples: ['<p>Hello, world!</p>'],
      })
      .exactOptional(),
    is_mjml: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
      })
      .exactOptional(),
    settings: z
      .object({
        attachment_key: z
          .string()
          .nullable()
          .meta({
            description:
              "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
            examples: ['attachments'],
          })
          .exactOptional(),
        layout_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
            examples: ['default'],
          })
          .exactOptional(),
        pre_content: z
          .string()
          .nullable()
          .meta({
            description:
              'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
        examples: [{ layout_key: 'default' }],
      }),
    subject: z
      .string()
      .meta({
        description:
          'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
        examples: ['Hello, world!'],
      }),
    text_body: z
      .string()
      .nullable()
      .meta({
        description:
          'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
        examples: ['Hello, world!'],
      })
      .exactOptional(),
    visual_blocks: z
      .union([EmailVisualBlocksSchema, z.any().nullable()])
      .meta({
        description:
          'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An email message template.',
    examples: [
      {
        html_body:
          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        settings: { layout_key: 'default' },
        subject: 'Welcome to {{ vars.app_name }}',
        text_body:
          'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
      },
    ],
  })

export type EmailTemplate = z.infer<typeof EmailTemplateSchema>

export const WorkflowEmailStepSchema = z
  .object({
    channel_group_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        examples: ['email'],
      })
      .exactOptional(),
    channel_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        examples: ['postmark'],
      })
      .exactOptional(),
    channel_overrides: z
      .union([EmailChannelSettingsSchema, z.any().nullable()])
      .meta({ description: 'A map of channel overrides for the channel step.' })
      .exactOptional(),
    channel_type: z
      .literal('email')
      .meta({
        description:
          'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
        examples: ['email'],
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this channel step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Send a message to the channel'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Channel'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['channel_step'],
      }),
    send_windows: z
      .array(SendWindowSchema)
      .nullable()
      .meta({
        description:
          'A list of send window objects. Must include one send window object per day of the week.',
      })
      .exactOptional(),
    template: EmailTemplateSchema,
    type: z
      .literal('channel')
      .meta({ description: 'The type of the workflow step.', examples: ['channel'] }),
  })
  .meta({
    description:
      'An email step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'postmark',
        channel_overrides: null,
        channel_type: 'email',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'Email channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          html_body:
            "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
          settings: { layout_key: 'default' },
          subject: 'Welcome to {{ vars.app_name }}',
          text_body:
            'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowEmailStep = z.infer<typeof WorkflowEmailStepSchema>

export const WorkflowAIAgentStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['AI agent step description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['AI agent step'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['ai_1'],
      }),
    settings: z
      .object({
        halt_on_error: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether to halt the workflow if the AI fetch fails.',
            examples: [true],
          })
          .exactOptional(),
        model: z
          .enum([
            'anthropic:claude-haiku-4-5',
            'anthropic:claude-sonnet-5',
            'anthropic:claude-opus-5',
            'anthropic:claude-sonnet-4-5',
            'anthropic:claude-sonnet-4-6',
            'anthropic:claude-opus-4-5',
            'anthropic:claude-opus-4-6',
            'openai:gpt-5.6-sol',
            'openai:gpt-5.6-terra',
            'openai:gpt-5.6-luna',
            'openai:gpt-5.2-chat-latest',
            'openai:gpt-5.2',
            'openai:gpt-5.2-pro',
          ])
          .meta({
            description: 'The AI model to use in `provider:model` format.',
            examples: ['anthropic:claude-haiku-4-5'],
          }),
        request_prompt: z
          .string()
          .meta({
            description: 'The prompt template for the AI request. Supports Liquid templating.',
            examples: ['You are a helpful assistant.'],
          }),
        response_schema: z
          .string()
          .nullable()
          .meta({
            description:
              'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
            examples: ['{"type": "object", "properties": {"summary": {"type": "string"}}}'],
          })
          .exactOptional(),
        response_type: z
          .enum(['text', 'json'])
          .meta({
            description: 'The type of response to expect from the AI model.',
            examples: ['text'],
          }),
        web_search_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether to enable web search for the AI request.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the AI agent step.' }),
    type: z
      .literal('ai_agent')
      .meta({ description: 'The type of the workflow step.', examples: ['ai_agent'] }),
  })
  .meta({
    description:
      "An AI agent function step. Fetches data from an AI model and merges it into the workflow's `data` scope for use in later steps. Supports Liquid templating in the prompt. Read more in the [docs](https://docs.knock.app/designing-workflows/ai-agent-function).",
    examples: [
      {
        name: 'AI agent step',
        ref: 'ai_agent_step',
        settings: {
          model: 'anthropic:claude-haiku-4-5',
          request_prompt: 'You are a helpful assistant.',
          response_type: 'text',
        },
        type: 'ai_agent',
      },
    ],
  })

export type WorkflowAIAgentStep = z.infer<typeof WorkflowAIAgentStepSchema>

export const DurationSchema = z
  .object({
    unit: z
      .enum(['minutes', 'hours', 'days', 'weeks', 'months'])
      .meta({ description: 'The unit of time.', examples: ['minutes'] }),
    value: z.int().meta({ description: 'The value of the duration.', examples: [10] }),
  })
  .meta({
    description: 'A duration of time, represented as a unit and a value.',
    examples: [{ unit: 'minutes', value: 10 }],
  })

export type Duration = z.infer<typeof DurationSchema>

export const DelayTimeWindowSchema = z
  .object({
    day: z
      .enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])
      .meta({ description: 'The day of the week.' }),
    from: z
      .string()
      .nullable()
      .meta({
        description: 'The time the window opens. When blank, the window is open all day.',
        examples: ['09:00'],
      })
      .exactOptional(),
    type: z
      .enum(['open', 'closed'])
      .meta({
        description:
          'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
        examples: ['open'],
      }),
    until: z
      .string()
      .nullable()
      .meta({
        description:
          'The time the window closes. When blank, the window is open until the end of the day.',
        examples: ['17:00'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A time window for a delay step. Describes a single day and when the delay can resume on it.',
    examples: [{ day: 'monday', from: '09:00', type: 'open', until: '17:00' }],
  })

export type DelayTimeWindow = z.infer<typeof DelayTimeWindowSchema>

export const WorkflowDelayStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this delay step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Delay for 10 seconds'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Delay'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['delay_step'],
      }),
    settings: z
      .object({
        delay_for: z
          .union([DurationSchema, z.any().nullable()])
          .meta({
            description:
              'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
          })
          .exactOptional(),
        delay_until_field_path: z
          .string()
          .meta({
            description:
              'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
            examples: ['recipient.delay_until'],
          })
          .exactOptional(),
        delay_until_time_windows: z
          .array(DelayTimeWindowSchema)
          .nullable()
          .meta({
            description:
              'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
          })
          .exactOptional(),
        workflow_version_mode: z
          .enum(['pinned', 'latest'])
          .nullable()
          .meta({
            description:
              'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
            examples: ['latest'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
      }),
    type: z
      .literal('delay')
      .meta({ description: 'The type of the workflow step.', examples: ['delay'] }),
  })
  .meta({
    description:
      'A delay function step. Read more in the [docs](https://docs.knock.app/designing-workflows/delay-function).',
    examples: [
      {
        conditions: {},
        description: 'Delay for 10 seconds',
        name: 'Delay',
        ref: 'delay_step',
        settings: { delay_for: { unit: 'seconds', value: 10 } },
        type: 'delay',
      },
    ],
  })

export type WorkflowDelayStep = z.infer<typeof WorkflowDelayStepSchema>

export const WorkflowWaitForEventIntegrationSourceEventSchema = z
  .object({
    event_key: z
      .string()
      .meta({ description: 'The name of the event to wait for.', examples: ['order.updated'] }),
    event_type: z
      .literal('integration_source')
      .meta({ description: 'The type of event to wait for.', examples: ['integration_source'] }),
    integration_source_key: z
      .string()
      .meta({
        description: 'The key of the integration source that emits the event to wait for.',
        examples: ['segment'],
      }),
    recipient_path: z
      .string()
      .nullable()
      .meta({
        description:
          'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
        examples: ['body.userId'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An integration source event to wait for.',
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'userId',
      },
    ],
  })

export type WorkflowWaitForEventIntegrationSourceEvent = z.infer<
  typeof WorkflowWaitForEventIntegrationSourceEventSchema
>

export const WorkflowWaitForEventMessageEventSchema = z
  .object({
    event_key: z
      .enum([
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
      ])
      .meta({ description: 'The message lifecycle event to wait for.', examples: ['interacted'] }),
    event_type: z
      .literal('message')
      .meta({ description: 'The type of event to wait for.', examples: ['message'] }),
    source_key: z
      .string()
      .meta({
        description: 'The key of the message source to scope the wait to.',
        examples: ['engagement-workflow'],
      }),
    source_type: z
      .enum(['workflow', 'broadcast', 'guide'])
      .meta({
        description: 'The type of message source to scope the wait to.',
        examples: ['workflow'],
      }),
  })
  .meta({
    description: 'A message event to wait for from a message source.',
    examples: [
      {
        event_key: 'interacted',
        event_type: 'message',
        source_key: 'engagement-workflow',
        source_type: 'workflow',
      },
    ],
  })

export type WorkflowWaitForEventMessageEvent = z.infer<
  typeof WorkflowWaitForEventMessageEventSchema
>

export const WorkflowWaitForEventWorkflowEventSchema = z
  .object({
    event_key: z
      .enum(['started', 'completed'])
      .meta({ description: 'The workflow lifecycle event to wait for.', examples: ['completed'] }),
    event_type: z
      .literal('workflow')
      .meta({ description: 'The type of event to wait for.', examples: ['workflow'] }),
    source_key: z
      .string()
      .meta({
        description: 'The key of the workflow whose lifecycle event should match this wait.',
        examples: ['onboarding'],
      }),
  })
  .meta({
    description:
      'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
    examples: [{ event_key: 'completed', event_type: 'workflow', source_key: 'onboarding' }],
  })

export type WorkflowWaitForEventWorkflowEvent = z.infer<
  typeof WorkflowWaitForEventWorkflowEventSchema
>

export const WorkflowWaitForEventAudienceEventSchema = z
  .object({
    audience_key: z
      .string()
      .meta({
        description: 'The key of the audience to wait for membership changes.',
        examples: ['vip-users'],
      }),
    event_key: z
      .enum(['enter', 'exit'])
      .meta({
        description: 'The audience membership transition to wait for.',
        examples: ['enter'],
      }),
    event_type: z
      .literal('audience')
      .meta({ description: 'The type of event to wait for.', examples: ['audience'] }),
  })
  .meta({
    description:
      'An audience membership event to wait for when a recipient enters or exits an audience.',
    examples: [{ audience_key: 'vip-users', event_key: 'enter', event_type: 'audience' }],
  })

export type WorkflowWaitForEventAudienceEvent = z.infer<
  typeof WorkflowWaitForEventAudienceEventSchema
>

export const WorkflowWaitForEventRecipientEventSchema = z
  .object({
    event_key: z
      .literal('updated')
      .meta({
        description: 'Recipient lifecycle event to wait for. Always "updated" today.',
        examples: ['updated'],
      })
      .exactOptional(),
    event_type: z
      .literal('recipient')
      .meta({ description: 'The type of event to wait for.', examples: ['recipient'] }),
  })
  .meta({
    description: 'A recipient updated event to wait for from the workflow recipient.',
    examples: [{ event_key: 'updated', event_type: 'recipient' }],
  })

export type WorkflowWaitForEventRecipientEvent = z.infer<
  typeof WorkflowWaitForEventRecipientEventSchema
>

export const WorkflowWaitForEventStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Wait for the order to be updated.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Wait for event'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['wait_for_event_1'],
      }),
    settings: z
      .xor([
        z
          .object({
            event: WorkflowWaitForEventIntegrationSourceEventSchema,
            expires_after: z
              .union([DurationSchema, z.any().nullable()])
              .meta({
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              })
              .exactOptional(),
            match_conditions: z
              .array(
                z.object({
                  conditions: z
                    .array(ConditionSchema)
                    .meta({ description: 'A list of conditions.' })
                    .exactOptional(),
                  operator: z
                    .literal('and')
                    .meta({
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A list of condition groups the incoming event must match to resolve the wait.',
              })
              .exactOptional(),
            on_match: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              })
              .exactOptional(),
            on_timeout: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings for waiting on an integration source event.' }),
        z
          .object({
            event: WorkflowWaitForEventMessageEventSchema,
            expires_after: z
              .union([DurationSchema, z.any().nullable()])
              .meta({
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              })
              .exactOptional(),
            match_conditions: z
              .array(
                z.object({
                  conditions: z
                    .array(ConditionSchema)
                    .meta({ description: 'A list of conditions.' })
                    .exactOptional(),
                  operator: z
                    .literal('and')
                    .meta({
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
              }),
            on_match: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              })
              .exactOptional(),
            on_timeout: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings for waiting on a message event.' }),
        z
          .object({
            event: WorkflowWaitForEventWorkflowEventSchema,
            expires_after: z
              .union([DurationSchema, z.any().nullable()])
              .meta({
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              })
              .exactOptional(),
            match_conditions: z
              .array(
                z.object({
                  conditions: z
                    .array(ConditionSchema)
                    .meta({ description: 'A list of conditions.' })
                    .exactOptional(),
                  operator: z
                    .literal('and')
                    .meta({
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
              }),
            on_match: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              })
              .exactOptional(),
            on_timeout: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings for waiting on a workflow event.' }),
        z
          .object({
            event: WorkflowWaitForEventAudienceEventSchema,
            expires_after: z
              .union([DurationSchema, z.any().nullable()])
              .meta({
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              })
              .exactOptional(),
            match_conditions: z
              .array(
                z.object({
                  conditions: z
                    .array(ConditionSchema)
                    .meta({ description: 'A list of conditions.' })
                    .exactOptional(),
                  operator: z
                    .literal('and')
                    .meta({
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A list of condition groups the incoming event must match to resolve the wait.',
              })
              .exactOptional(),
            on_match: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              })
              .exactOptional(),
            on_timeout: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings for waiting on an audience membership event.' }),
        z
          .object({
            event: WorkflowWaitForEventRecipientEventSchema,
            expires_after: z
              .union([DurationSchema, z.any().nullable()])
              .meta({
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              })
              .exactOptional(),
            match_conditions: z
              .array(
                z.object({
                  conditions: z
                    .array(ConditionSchema)
                    .meta({ description: 'A list of conditions.' })
                    .exactOptional(),
                  operator: z
                    .literal('and')
                    .meta({
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A list of condition groups the incoming event must match to resolve the wait.',
              })
              .exactOptional(),
            on_match: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              })
              .exactOptional(),
            on_timeout: z
              .enum(['continue', 'halt'])
              .meta({
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings for waiting on a recipient change event.' }),
      ])
      .meta({
        description:
          'The settings for the wait for event step. When `event.event_type` is `message` or `workflow`, `match_conditions` is required.',
      }),
    type: z
      .literal('wait_for_event')
      .meta({ description: 'The type of the workflow step.', examples: ['wait_for_event'] }),
  })
  .meta({
    description:
      'A wait for event function step that pauses a workflow until a matching event is received.',
    examples: [
      {
        name: 'Wait for message event',
        ref: 'wait_for_event_1',
        settings: {
          event: {
            event_key: 'interacted',
            event_type: 'message',
            source_key: 'engagement-workflow',
            source_type: 'workflow',
          },
          expires_after: { unit: 'days', value: 1 },
          match_conditions: [
            {
              conditions: [
                { argument: 'msg_123', operator: 'equal_to', variable: 'event.message_id' },
              ],
              operator: 'and',
            },
          ],
          on_match: 'continue',
          on_timeout: 'halt',
        },
        type: 'wait_for_event',
      },
    ],
  })

export type WorkflowWaitForEventStep = z.infer<typeof WorkflowWaitForEventStepSchema>

export const WorkflowBatchStepSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Batch step description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Batch step'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['batch_step'],
      }),
    settings: z
      .object({
        batch_execution_mode: z
          .enum(['accumulate', 'flush_leading'])
          .nullable()
          .meta({
            description:
              'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
            examples: ['accumulate'],
          })
          .exactOptional(),
        batch_items_max_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
            examples: [1000],
          })
          .exactOptional(),
        batch_items_render_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
            examples: [10],
          })
          .exactOptional(),
        batch_key: z
          .string()
          .nullable()
          .meta({
            description: 'The data property to use to batch notifications per recipient.',
            examples: ['data.project_id'],
          })
          .exactOptional(),
        batch_order: z
          .enum(['asc', 'desc'])
          .nullable()
          .meta({
            description:
              'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
            examples: ['asc'],
          })
          .exactOptional(),
        batch_until_field_path: z
          .string()
          .nullable()
          .meta({
            description:
              'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
            examples: ['recipient.batch_until'],
          })
          .exactOptional(),
        batch_window: z
          .union([DurationSchema, z.any().nullable()])
          .meta({
            description:
              'The window of time to collect events in the batch. Must be 90 days or less.',
          })
          .exactOptional(),
        batch_window_extension_limit: z
          .union([DurationSchema, z.any().nullable()])
          .meta({
            description:
              'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
          })
          .exactOptional(),
        batch_window_type: z
          .enum(['fixed', 'sliding'])
          .nullable()
          .meta({
            description: 'The type of the batch window used. One of: `fixed` or `sliding`.',
            examples: ['fixed'],
          })
          .exactOptional(),
        workflow_version_mode: z
          .enum(['pinned', 'latest'])
          .nullable()
          .meta({
            description:
              'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
            examples: ['latest'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the batch step.' }),
    type: z
      .literal('batch')
      .meta({ description: 'The type of the workflow step.', examples: ['batch'] }),
  })
  .meta({
    description:
      'A batch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/batch-function).',
    examples: [
      {
        description: 'Batch step description',
        name: 'Batch step',
        ref: 'batch_step',
        settings: { batch_key: 'data.project_id', batch_window: { unit: 'minutes', value: 10 } },
        type: 'batch',
      },
    ],
  })

export type WorkflowBatchStep = z.infer<typeof WorkflowBatchStepSchema>

export const RequestTemplateSchema = z
  .object({
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the request. Only used for POST or PUT requests.',
        examples: ['{"key": "value"}'],
      })
      .exactOptional(),
    headers: z
      .xor([
        z
          .string()
          .meta({
            description:
              'A template string that should resolve to a JSON object representing the headers.',
            examples: ['{{ data.request_headers }}'],
          }),
        z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'The key of the header.', examples: ['X-API-Key'] }),
              value: z
                .string()
                .meta({ description: 'The value of the header.', examples: ['1234567890'] }),
            }),
          )
          .meta({
            description:
              'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
          }),
      ])
      .meta({
        description:
          'The headers of the request. Can be a template string or a list of key-value pairs.',
        examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      })
      .exactOptional(),
    method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method of the request.', examples: ['post'] }),
    query_params: z
      .xor([
        z
          .string()
          .meta({
            description:
              'A template string that should resolve to a JSON object representing the query params.',
            examples: ['{{ data.request_query_params }}'],
          }),
        z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'The key of the query param.', examples: ['key'] }),
              value: z
                .string()
                .meta({ description: 'The value of the query param.', examples: ['value'] }),
            }),
          )
          .meta({
            description:
              'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            examples: [[{ key: 'key', value: 'value' }]],
          }),
      ])
      .meta({
        description:
          'The query params of the request. Can be a template string or a list of key-value pairs.',
        examples: [[{ key: 'key', value: 'value' }]],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the request.', examples: ['https://example.com'] }),
  })
  .meta({
    description: 'A request template for a fetch function step.',
    examples: [
      {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
    ],
  })

export type RequestTemplate = z.infer<typeof RequestTemplateSchema>

export const WorkflowFetchStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Fetch step description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Fetch step'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['fetch_step'],
      }),
    settings: RequestTemplateSchema,
    type: z
      .literal('http_fetch')
      .meta({ description: 'The type of the workflow step.', examples: ['http_fetch'] }),
  })
  .meta({
    description:
      "A fetch function step. Retrieves data from an external source and merges it into the workflow's `data` scope for use in later steps. Read more in the [docs](https://docs.knock.app/designing-workflows/fetch-function).",
    examples: [
      {
        name: 'Fetch step',
        ref: 'fetch_1',
        settings: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          url: 'https://example.com',
        },
        type: 'http_fetch',
      },
    ],
  })

export type WorkflowFetchStep = z.infer<typeof WorkflowFetchStepSchema>

export const WorkflowUpdateDataStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Update data step description.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Update data'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['update_data_1'],
      }),
    settings: z
      .object({
        data: z
          .string()
          .meta({
            description:
              "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
            examples: ['{"key": "value"}'],
          }),
      })
      .meta({ description: 'The settings for the update data step.' }),
    type: z
      .literal('update_data')
      .meta({ description: 'The type of the workflow step.', examples: ['update_data'] }),
  })
  .meta({
    description:
      "An update data function step. Merges data into the workflow's `data` scope for use in subsequent steps.",
    examples: [
      {
        description: 'Update data step description.',
        name: 'Update data',
        ref: 'update_data_1',
        settings: { data: '{"key": "value"}' },
        type: 'update_data',
      },
    ],
  })

export type WorkflowUpdateDataStep = z.infer<typeof WorkflowUpdateDataStepSchema>

export const WorkflowUpdateObjectStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Update object step description.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Update object'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['update_object_1'],
      }),
    settings: z
      .object({
        recipient_gid: z
          .string()
          .meta({
            description:
              'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
            examples: ['gid://Object/projects/123'],
          }),
        update_properties: z
          .string()
          .meta({
            description:
              'A JSON string or Liquid template that evaluates to the properties to update on the object.',
            examples: ['{"status": "active", "updated_at": "{{ timestamp }}"}'],
          }),
      })
      .meta({ description: 'The settings for the update object step.' }),
    type: z
      .literal('update_object')
      .meta({ description: 'The type of the workflow step.', examples: ['update_object'] }),
  })
  .meta({
    description:
      'An update object step. Updates properties of a specific object referenced in the workflow.',
    examples: [
      {
        description: 'Update object step description.',
        name: 'Update object',
        ref: 'update_object_1',
        settings: {
          recipient_gid: 'gid://Object/projects/123',
          update_properties: '{"status": "active"}',
        },
        type: 'update_object',
      },
    ],
  })

export type WorkflowUpdateObjectStep = z.infer<typeof WorkflowUpdateObjectStepSchema>

export const WorkflowUpdateTenantStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Update tenant step description.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Update tenant'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['update_tenant_1'],
      }),
    settings: z
      .object({
        recipient_gid: z
          .string()
          .nullable()
          .meta({
            description:
              "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
            examples: ['gid://Object/$tenants/tenant-123'],
          })
          .exactOptional(),
        recipient_mode: z
          .enum(['current', 'reference'])
          .meta({
            description:
              "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
            examples: ['reference'],
          }),
        update_properties: z
          .string()
          .meta({
            description:
              'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
            examples: ['{"name": "Updated Tenant", "status": "active"}'],
          }),
      })
      .meta({ description: 'The settings for the update tenant step.' }),
    type: z
      .literal('update_tenant')
      .meta({ description: 'The type of the workflow step.', examples: ['update_tenant'] }),
  })
  .meta({
    description:
      'An update tenant step. Updates properties of a specific tenant referenced in the workflow.',
    examples: [
      {
        description: 'Update tenant step description.',
        name: 'Update tenant',
        ref: 'update_tenant_1',
        settings: {
          recipient_gid: 'gid://Object/$tenants/tenant-123',
          recipient_mode: 'reference',
          update_properties: '{"name": "Updated Tenant"}',
        },
        type: 'update_tenant',
      },
    ],
  })

export type WorkflowUpdateTenantStep = z.infer<typeof WorkflowUpdateTenantStepSchema>

export const WorkflowUpdateUserStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Update user step description.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Update user'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['update_user_1'],
      }),
    settings: z
      .object({
        recipient_gid: z
          .string()
          .nullable()
          .meta({
            description:
              "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
            examples: ['gid://Object/$users/user-123'],
          })
          .exactOptional(),
        recipient_mode: z
          .enum(['current', 'reference'])
          .meta({
            description:
              "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
            examples: ['reference'],
          }),
        update_properties: z
          .string()
          .meta({
            description:
              'A JSON string or Liquid template that evaluates to the properties to update on the user.',
            examples: ['{"name": "Updated User", "email": "user@example.com"}'],
          }),
      })
      .meta({ description: 'The settings for the update user step.' }),
    type: z
      .literal('update_user')
      .meta({ description: 'The type of the workflow step.', examples: ['update_user'] }),
  })
  .meta({
    description:
      'An update user step. Updates properties of a specific user referenced in the workflow.',
    examples: [
      {
        description: 'Update user step description.',
        name: 'Update user',
        ref: 'update_user_1',
        settings: {
          recipient_gid: 'gid://Object/$users/user-123',
          recipient_mode: 'reference',
          update_properties: '{"name": "Updated User"}',
        },
        type: 'update_user',
      },
    ],
  })

export type WorkflowUpdateUserStep = z.infer<typeof WorkflowUpdateUserStepSchema>

export const WorkflowThrottleStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Throttle step description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Throttle step'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['throttle_step'],
      }),
    settings: z
      .object({
        throttle_key: z
          .string()
          .nullable()
          .meta({
            description: 'The data property to use to throttle notifications per recipient.',
            examples: ['data.project_id'],
          })
          .exactOptional(),
        throttle_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of workflows to allow within the duration window. Defaults to 1.',
            examples: [1],
          })
          .exactOptional(),
        throttle_window: z
          .union([DurationSchema, z.any().nullable()])
          .nullable()
          .meta({ description: 'The duration of the throttle window.' })
          .exactOptional(),
        throttle_window_field_path: z
          .string()
          .nullable()
          .meta({
            description:
              'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
            examples: ['recipient.throttle_window'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the throttle step.' }),
    type: z
      .literal('throttle')
      .meta({ description: 'The type of the workflow step.', examples: ['throttle'] }),
  })
  .meta({
    description:
      'A throttle function step. Read more in the [docs](https://docs.knock.app/designing-workflows/throttle-function).',
    examples: [
      {
        name: 'Throttle step',
        ref: 'throttle_step',
        settings: {
          throttle_key: 'data.project_id',
          throttle_limit: 1,
          throttle_window: { unit: 'minutes', value: 10 },
        },
        type: 'throttle',
      },
    ],
  })

export type WorkflowThrottleStep = z.infer<typeof WorkflowThrottleStepSchema>

export const WorkflowTriggerWorkflowStepSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this trigger workflow step.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description for the workflow step.',
        examples: ['Trigger workflow step description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Trigger workflow step'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['trigger_workflow_step'],
      }),
    settings: z
      .object({
        actor: z
          .string()
          .meta({
            description: 'The actor to trigger the workflow with. Supports liquid.',
            examples: ['{{ actor.id }}'],
          })
          .exactOptional(),
        cancellation_key: z
          .string()
          .meta({
            description: 'The cancellation key to trigger the workflow with. Supports liquid.',
            examples: ['{{ workflow.cancellation_key }}'],
          })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description: 'The data to be supplied to the workflow. Supports liquid.',
            examples: ['{{ data | json }}'],
          })
          .exactOptional(),
        recipients: z
          .string()
          .meta({
            description:
              'The recipients or recipient to trigger the workflow for. Supports liquid.',
            examples: ['{{ recipient.id }}'],
          })
          .exactOptional(),
        tenant: z
          .string()
          .meta({
            description: 'The tenant to trigger the workflow with. Supports liquid.',
            examples: ['{{ tenant.id }}'],
          })
          .exactOptional(),
        workflow_key: z
          .string()
          .meta({
            description: 'The key of the workflow to trigger. Supports liquid.',
            examples: ['dinosaurs-loose'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the workflow trigger workflow step.' }),
    type: z
      .literal('trigger_workflow')
      .meta({ description: 'The type of the workflow step.', examples: ['trigger_workflow'] }),
  })
  .meta({
    description:
      'A workflow trigger function step. Read more in the [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).',
    examples: [
      {
        name: 'Trigger workflow step',
        ref: 'trigger_workflow_step',
        settings: {
          actor: '{{ actor.id }}',
          cancellation_key: '{{ workflow.cancellation_key }}',
          data: '{{ data | json }}',
          recipients: '{{ recipient.id }}',
          tenant: '{{ tenant.id }}',
          workflow_key: 'dinosaurs-loose',
        },
        type: 'trigger_workflow',
      },
    ],
  })

export type WorkflowTriggerWorkflowStep = z.infer<typeof WorkflowTriggerWorkflowStepSchema>

type WorkflowRandomCohortStepType = {
  cohort_branches: z.infer<typeof WorkflowRandomCohortStepBranchSchema>[]
  cohort_key?: string | null
  description?: string | null
  name?: string | null
  ref: string
  type: 'random_cohort'
}

export const WorkflowRandomCohortStepSchema: z.ZodType<WorkflowRandomCohortStepType> = z
  .object({
    cohort_branches: z
      .array(z.lazy(() => WorkflowRandomCohortStepBranchSchema))
      .meta({
        description:
          'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      }),
    cohort_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
        examples: ['tenant.id'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Experiment step description.'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Experiment'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['experiment_1'],
      }),
    type: z
      .literal('random_cohort')
      .meta({ description: 'The type of step.', examples: ['random_cohort'] }),
  })
  .meta({
    description:
      'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
    examples: [
      {
        cohort_branches: [
          { name: 'Control', percentage: '50', steps: [], terminates: false },
          { name: 'Variant', percentage: '50', steps: [], terminates: false },
        ],
        description: 'Experiment step description.',
        name: 'Experiment',
        ref: 'experiment_1',
        type: 'random_cohort',
      },
    ],
  })

export type WorkflowRandomCohortStep = z.infer<typeof WorkflowRandomCohortStepSchema>

type WorkflowRandomCohortStepBranchType = {
  name?: string
  percentage: string
  steps?: z.infer<typeof WorkflowStepSchema>[]
  terminates?: boolean
}

export const WorkflowRandomCohortStepBranchSchema: z.ZodType<WorkflowRandomCohortStepBranchType> = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the cohort branch.', examples: ['Control'] })
      .exactOptional(),
    percentage: z
      .string()
      .meta({
        description:
          'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
        examples: ['50'],
      }),
    steps: z
      .array(z.lazy(() => WorkflowStepSchema))
      .meta({
        description:
          'A list of steps that will be executed for recipients assigned to this cohort.',
      })
      .exactOptional(),
    terminates: z
      .boolean()
      .meta({
        description:
          'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A cohort branch in an experiment step.',
    examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
  })

export type WorkflowRandomCohortStepBranch = z.infer<typeof WorkflowRandomCohortStepBranchSchema>

type WorkflowStepType =
  | z.infer<typeof WorkflowWebhookStepSchema>
  | z.infer<typeof WorkflowInAppFeedStepSchema>
  | z.infer<typeof WorkflowInAppGuideStepSchema>
  | z.infer<typeof WorkflowChatStepSchema>
  | z.infer<typeof WorkflowSmsStepSchema>
  | z.infer<typeof WorkflowPushStepSchema>
  | z.infer<typeof WorkflowEmailStepSchema>
  | z.infer<typeof WorkflowAIAgentStepSchema>
  | z.infer<typeof WorkflowDelayStepSchema>
  | z.infer<typeof WorkflowWaitForEventStepSchema>
  | z.infer<typeof WorkflowBatchStepSchema>
  | z.infer<typeof WorkflowFetchStepSchema>
  | z.infer<typeof WorkflowUpdateDataStepSchema>
  | z.infer<typeof WorkflowUpdateObjectStepSchema>
  | z.infer<typeof WorkflowUpdateTenantStepSchema>
  | z.infer<typeof WorkflowUpdateUserStepSchema>
  | z.infer<typeof WorkflowThrottleStepSchema>
  | z.infer<typeof WorkflowBranchStepSchema>
  | z.infer<typeof WorkflowRandomCohortStepSchema>
  | z.infer<typeof WorkflowTriggerWorkflowStepSchema>

export const WorkflowStepSchema: z.ZodType<WorkflowStepType> = z
  .union([
    WorkflowWebhookStepSchema,
    WorkflowInAppFeedStepSchema,
    WorkflowInAppGuideStepSchema,
    WorkflowChatStepSchema,
    WorkflowSmsStepSchema,
    WorkflowPushStepSchema,
    WorkflowEmailStepSchema,
    WorkflowAIAgentStepSchema,
    WorkflowDelayStepSchema,
    WorkflowWaitForEventStepSchema,
    WorkflowBatchStepSchema,
    WorkflowFetchStepSchema,
    WorkflowUpdateDataStepSchema,
    WorkflowUpdateObjectStepSchema,
    WorkflowUpdateTenantStepSchema,
    WorkflowUpdateUserStepSchema,
    WorkflowThrottleStepSchema,
    z.lazy(() => WorkflowBranchStepSchema),
    z.lazy(() => WorkflowRandomCohortStepSchema),
    WorkflowTriggerWorkflowStepSchema,
  ])
  .meta({
    description:
      'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
    examples: [
      {
        channel_group_key: null,
        channel_key: 'postmark',
        channel_overrides: null,
        channel_type: 'email',
        conditions: null,
        description: 'This is a description of the channel step',
        name: 'Email channel step',
        ref: 'channel_step',
        send_windows: null,
        template: {
          html_body:
            "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
          settings: { layout_key: 'default' },
          subject: 'Welcome to {{ vars.app_name }}',
          text_body:
            'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
        },
        type: 'channel',
      },
    ],
  })

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>

type WorkflowBranchStepType = {
  branches: {
    conditions?: z.infer<typeof ConditionGroupSchema> | ({ [key: string]: unknown } | null)
    name?: string
    steps?: z.infer<typeof WorkflowStepSchema>[]
    terminates?: boolean
  }[]
  description?: string
  name?: string | null
  ref: string
  type: 'branch'
}

export const WorkflowBranchStepSchema: z.ZodType<WorkflowBranchStepType> = z
  .object({
    branches: z
      .array(
        z
          .object({
            conditions: z
              .union([ConditionGroupSchema, z.any().nullable()])
              .meta({ description: 'A set of conditions to be evaluated for this branch.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'The name of the branch.',
                examples: ['The name of the branch.'],
              })
              .exactOptional(),
            steps: z
              .array(z.lazy(() => WorkflowStepSchema))
              .meta({
                description: 'A list of steps that will be executed if the branch is chosen.',
              })
              .exactOptional(),
            terminates: z
              .boolean()
              .meta({
                description:
                  'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({
            description: 'A branch in a branch step.',
            examples: [
              {
                conditions: {
                  all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
                },
                name: 'Pro plan',
                steps: [],
                terminates: false,
              },
            ],
          }),
      )
      .meta({ description: 'A list of workflow branches to be evaluated.' }),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        examples: ['Branch description'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the workflow step.', examples: ['Branch'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference key of the workflow step. Must be unique per workflow.',
        examples: ['branch_step'],
      }),
    type: z.literal('branch').meta({ description: 'The type of step.', examples: ['branch'] }),
  })
  .meta({
    description:
      'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
    examples: [
      {
        branches: [
          {
            conditions: {
              all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
            },
            name: 'Pro plan',
            steps: [],
            terminates: false,
          },
          { conditions: null, name: 'Default', steps: [], terminates: false },
        ],
        description: 'Branch description',
        name: 'Branch 1',
        ref: 'branch_1',
        type: 'branch',
      },
    ],
  })

export type WorkflowBranchStep = z.infer<typeof WorkflowBranchStepSchema>

export const MessageTypeVariantSchema = z
  .object({
    fields: z
      .array(
        z.union([
          MessageTypeBooleanFieldSchema,
          MessageTypeButtonFieldSchema,
          MessageTypeColorFieldSchema,
          MessageTypeImageFieldSchema,
          MessageTypeJsonFieldSchema,
          MessageTypeListFieldSchema,
          MessageTypeMarkdownFieldSchema,
          MessageTypeMultiSelectFieldSchema,
          MessageTypeNumberFieldSchema,
          MessageTypeSelectFieldSchema,
          MessageTypeTextFieldSchema,
          MessageTypeTextareaFieldSchema,
          MessageTypeUrlFieldSchema,
        ]),
      )
      .meta({ description: 'The field types available for the variant.' }),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the variant. Must be at maximum 255 characters in length.',
      }),
  })
  .meta({
    description: 'A variant of a message type.',
    examples: [
      {
        fields: [
          {
            key: 'text_field',
            label: 'My text field',
            settings: {
              description: 'A description of the text field',
              max_length: 100,
              min_length: 10,
              required: true,
            },
            type: 'text',
          },
        ],
        key: 'default',
        name: 'Default',
      },
    ],
  })

export type MessageTypeVariant = z.infer<typeof MessageTypeVariantSchema>

export const MessageTypeRequestSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
      }),
    icon_name: z
      .string()
      .meta({ description: 'The icon name of the message type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A name for the message type. Must be at maximum 255 characters in length.',
      }),
    preview: z
      .string()
      .meta({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: z
      .string()
      .meta({ description: 'The semantic version of the message type.', examples: ['1.0.0'] })
      .exactOptional(),
    variants: z
      .array(MessageTypeVariantSchema)
      .meta({ description: 'The variants of the message type.' })
      .exactOptional(),
  })
  .meta({
    description: 'A request to create a message type.',
    examples: [
      {
        description: 'This is a message type',
        name: 'My Message Type',
        preview: '<div>Hello, world!</div>',
        variants: [
          {
            fields: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            key: 'default',
            name: 'Default',
          },
        ],
      },
    ],
  })

export type MessageTypeRequest = z.infer<typeof MessageTypeRequestSchema>

export const VariableRequestSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
      })
      .exactOptional(),
    environment_values: z
      .record(z.string(), z.string().nullable())
      .meta({
        description:
          'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
      })
      .exactOptional(),
    type: z
      .enum(['public', 'secret'])
      .meta({
        description:
          'The type of the variable. Required, and it cannot be changed after the variable is created.',
      }),
    value: z
      .string()
      .nullable()
      .meta({
        description:
          'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to create or update a variable.',
    examples: [
      {
        description: 'Source signing secret',
        environment_values: { development: 'my_dev_secret_value', production: '' },
        type: 'secret',
        value: 'my_secret_value',
      },
    ],
  })

export type VariableRequest = z.infer<typeof VariableRequestSchema>

export const GoalConditionSchema = z
  .object({
    event: z
      .union([
        WorkflowWaitForEventIntegrationSourceEventSchema,
        WorkflowWaitForEventAudienceEventSchema,
      ])
      .meta({
        description: 'The event to track. Supports integration_source and audience event types.',
      }),
    match_conditions: z
      .array(ConditionGroupSchema)
      .meta({
        description:
          'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A goal condition consisting of a polymorphic event and optional match conditions.',
    examples: [
      {
        event: {
          event_key: 'order.completed',
          event_type: 'integration_source',
          integration_source_key: 'stripe',
          recipient_path: 'body.userId',
        },
        match_conditions: [
          {
            conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
            operator: 'and',
          },
        ],
      },
    ],
  })

export type GoalCondition = z.infer<typeof GoalConditionSchema>

export const GoalSchema = z
  .object({
    condition: GoalConditionSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the goal was created. (read-only).' }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional description for the goal. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the goal exists. (read-only).' }),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
    name: z
      .string()
      .meta({
        description:
          'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
    sha: z.string().meta({ description: 'The SHA hash of the goal data. (read-only).' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the goal was last updated. (read-only).' }),
  })
  .meta({
    description:
      'A goal defines an event condition that is tracked and attributed to messaging resources.',
    examples: [
      {
        condition: {
          event: {
            event_key: 'order.completed',
            event_type: 'integration_source',
            integration_source_key: 'stripe',
            recipient_path: 'body.userId',
          },
          match_conditions: [
            {
              conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
              operator: 'and',
            },
          ],
        },
        created_at: '2024-06-01T00:00:00Z',
        description: 'Tracks when a trial user converts to paid',
        environment: 'development',
        key: 'trial-conversion',
        name: 'Trial Conversion',
        sha: 'abc123def456',
        updated_at: '2024-06-01T00:00:00Z',
      },
    ],
  })

export type Goal = z.infer<typeof GoalSchema>

export const PaginatedGoalResponseSchema = z
  .object({
    entries: z.array(GoalSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Goal. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedGoalResponse = z.infer<typeof PaginatedGoalResponseSchema>

export const GoalAttachmentRequestSchema = z
  .object({
    attribution_window_days: z
      .int()
      .min(1)
      .max(30)
      .meta({
        description:
          'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Settings for the goal attachment.',
    examples: [{ attribution_window_days: 7 }],
  })

export type GoalAttachmentRequest = z.infer<typeof GoalAttachmentRequestSchema>

export const SourceEventActionMappingSchema = z
  .object({
    action_parameters: z
      .any()
      .nullable()
      .meta({ description: 'The action-specific parameters for the mapping.' })
      .exactOptional(),
    action_type: z
      .enum([
        'workflows_trigger',
        'users_identify',
        'users_delete',
        'objects_set',
        'objects_delete',
        'objects_subscribe',
        'objects_unsubscribe',
        'tenants_set',
        'tenants_delete',
        'audiences_add_member',
        'audiences_remove_member',
      ])
      .meta({
        description: 'The action that is performed when this mapping matches a source event.',
      }),
    active: z
      .boolean()
      .meta({
        description:
          'Whether the mapping is active. Inactive mappings are skipped during execution.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the mapping was created.' }),
    event_type: z
      .string()
      .meta({ description: 'The decoded event type that triggers the action.' }),
    is_deleted: z
      .boolean()
      .meta({
        description:
          "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the mapping was last updated.' }),
  })
  .meta({
    description: 'An action mapping attached to a source event.',
    examples: [
      {
        action_parameters: null,
        action_type: 'workflows_trigger',
        active: true,
        created_at: '2021-01-01T00:00:00Z',
        event_type: 'Order Created',
        is_deleted: false,
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type SourceEventActionMapping = z.infer<typeof SourceEventActionMappingSchema>

export const SourcePreprocessScriptSchema = z
  .object({
    language: z
      .literal('javascript')
      .meta({ description: 'The programming language used by the preprocess script.' }),
    source: z.string().meta({ description: 'The source code for the preprocess script.' }),
  })
  .meta({
    description: 'A script that runs before source events are mapped.',
    examples: [{ language: 'javascript', source: 'return event;' }],
  })

export type SourcePreprocessScript = z.infer<typeof SourcePreprocessScriptSchema>

export const SourceEnvironmentSettingsSchema = z
  .object({
    mappings: z
      .array(SourceEventActionMappingSchema)
      .meta({
        description: 'Event action mappings configured for this source in the environment.',
      }),
    settings: z
      .looseObject({
        endpoint: z
          .string()
          .meta({
            description: 'The public endpoint that receives source events for this environment.',
          })
          .exactOptional(),
        enforce_idempotency: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the source processes events idempotently (CDP legacy sources only).',
          })
          .exactOptional(),
        enforce_verification: z.boolean().exactOptional(),
        event_type_path: z.string().nullable().exactOptional(),
        handle_identifies: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the source processes identify calls (CDP legacy sources only).',
          })
          .exactOptional(),
        idempotency_key_path: z.string().nullable().exactOptional(),
        preprocess_script: z
          .xor([SourcePreprocessScriptSchema])
          .nullable()
          .meta({
            description:
              'The resolved preprocess script for this source environment, if configured.',
          })
          .exactOptional(),
        timestamp_path: z.string().nullable().exactOptional(),
      })
      .meta({
        description:
          'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when these environment settings were last updated.' }),
  })
  .meta({
    description: 'Environment-specific settings for a source.',
    examples: [
      {
        mappings: [],
        settings: {
          endpoint: 'https://api.knock.app/integrations/receive/src_123',
          enforce_verification: false,
          event_type_path: 'body.event',
          idempotency_key_path: 'body.messageId',
          preprocess_script: { language: 'javascript', source: 'return event;' },
          timestamp_path: 'body.timestamp',
        },
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type SourceEnvironmentSettings = z.infer<typeof SourceEnvironmentSettingsSchema>

export const SourceSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the source was created.' }),
    custom_image_url: z
      .string()
      .nullable()
      .meta({ description: 'An optional URL for a custom image representing the source.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the source.' })
      .exactOptional(),
    environment_settings: z
      .record(z.string(), SourceEnvironmentSettingsSchema)
      .meta({ description: 'Per-environment settings keyed by environment slug.' }),
    key: z.string().meta({ description: 'The unique key for the source within the project.' }),
    name: z.string().meta({ description: 'The human-readable name of the source.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the source was last updated.' }),
  })
  .meta({
    description: 'A source that receives external events and maps them to Knock actions.',
    examples: [
      {
        created_at: '2021-01-01T00:00:00Z',
        custom_image_url: null,
        description: 'Receives events from Segment.',
        environment_settings: {
          development: {
            mappings: [],
            settings: {
              endpoint: 'https://api.knock.app/integrations/receive/src_123',
              enforce_idempotency: true,
              enforce_verification: false,
              event_type_path: 'body.event',
              handle_identifies: true,
              idempotency_key_path: 'body.messageId',
              preprocess_script: { language: 'javascript', source: 'return event;' },
              timestamp_path: 'body.timestamp',
            },
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
        key: 'segment-source',
        name: 'Segment Source',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type Source = z.infer<typeof SourceSchema>

export const WrappedSourceResponseSchema = z
  .object({ source: SourceSchema })
  .meta({
    description: 'Wraps the Source response under the `source` key.',
    examples: [
      {
        source: {
          created_at: '2021-01-01T00:00:00Z',
          custom_image_url: null,
          description: 'Receives events from Segment.',
          environment_settings: {
            development: {
              mappings: [],
              settings: {
                endpoint: 'https://api.knock.app/integrations/receive/src_123',
                enforce_idempotency: true,
                enforce_verification: false,
                event_type_path: 'body.event',
                handle_identifies: true,
                idempotency_key_path: 'body.messageId',
                preprocess_script: { language: 'javascript', source: 'return event;' },
                timestamp_path: 'body.timestamp',
              },
              updated_at: '2021-01-01T00:00:00Z',
            },
          },
          key: 'segment-source',
          name: 'Segment Source',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedSourceResponse = z.infer<typeof WrappedSourceResponseSchema>

export const RequestTemplateQueryParamsStringSchema = z
  .string()
  .meta({
    description:
      'A template string that should resolve to a JSON object representing the query params.',
    examples: ['{{ data.request_query_params }}'],
  })

export type RequestTemplateQueryParamsString = z.infer<
  typeof RequestTemplateQueryParamsStringSchema
>

export const GuideActivationUrlPatternSchema = z
  .object({
    directive: z
      .enum(['allow', 'block'])
      .default('allow')
      .meta({ description: 'Whether to allow or block the guide at the specified location.' }),
    pathname: z
      .string()
      .meta({
        description: 'The URL pathname pattern to match against. Must be a valid URI path.',
        examples: ['/dashboard/*'],
      })
      .exactOptional(),
    search: z
      .string()
      .meta({
        description:
          "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
        examples: ['tab=settings&*'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
    examples: [{ directive: 'allow', pathname: '/dashboard/*', search: 'tab=settings' }],
  })

export type GuideActivationUrlPattern = z.infer<typeof GuideActivationUrlPatternSchema>

export const GuideStepSchema = z
  .object({
    name: z.string().meta({ description: 'A name for the step.' }).exactOptional(),
    ref: z
      .string()
      .meta({
        description:
          'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
        examples: ['welcome-step'],
      }),
    schema_key: z
      .string()
      .meta({
        description: 'The key of the template schema to use for this step.',
        examples: ['tooltip'],
      }),
    schema_semver: z
      .string()
      .meta({
        description: 'The semantic version of the template schema to use.',
        examples: ['1.0.0'],
      }),
    schema_variant_key: z
      .string()
      .meta({
        description: 'The key of the template schema variant to use.',
        examples: ['default'],
      }),
    values: z
      .any()
      .meta({
        description:
          "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
        examples: [{ text_field: 'value' }],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A step in a guide that corresponds to a piece of UI and its content.',
    examples: [
      {
        name: 'Welcome to the App',
        ref: 'welcome-step',
        schema_key: 'tooltip',
        schema_semver: '1.0.0',
        schema_variant_key: 'default',
        values: { text_field: 'value' },
      },
    ],
  })

export type GuideStep = z.infer<typeof GuideStepSchema>

export const GuideRequestSchema = z
  .object({
    activation_url_patterns: z
      .array(GuideActivationUrlPatternSchema)
      .meta({
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      })
      .exactOptional(),
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the guide was archived.' })
      .exactOptional(),
    channel_key: z
      .string()
      .meta({ description: 'The key of the channel in which the guide exists.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the guide was deleted.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    guide_audience_conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A name for the guide. Must be at maximum 255 characters in length.' }),
    steps: z
      .array(GuideStepSchema)
      .meta({ description: 'A list of guide step objects in the guide.' }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      })
      .exactOptional(),
    target_audience_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the target audience for the guide. When not set, will default to targeting all users.',
      })
      .exactOptional(),
    target_property_conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to create or update a guide.',
    examples: [
      {
        activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
        channel_key: 'in-app-guide',
        description: 'A guide to help users get started with the application',
        name: 'Getting Started Guide',
        steps: [
          {
            name: 'Welcome to the App',
            ref: 'welcome-step',
            schema_key: 'tooltip',
            schema_semver: '1.0.0',
            schema_variant_key: 'default',
            values: { text_field: 'value' },
          },
        ],
        target_property_conditions: {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
      },
    ],
  })

export type GuideRequest = z.infer<typeof GuideRequestSchema>

export const WebhookSchema = z
  .object({
    active: z.boolean().meta({ description: 'Whether the webhook is currently active.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the webhook was created.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the webhook.' })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .meta({
        description:
          'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
      }),
    id: z.uuid().meta({ description: 'The unique identifier for the webhook.' }),
    secret_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the webhook was last updated.' }),
    url: z.string().meta({ description: 'The URL that the webhook will send events to.' }),
  })
  .meta({
    description: 'An outbound webhook that receives event notifications.',
    examples: [
      {
        active: true,
        created_at: '2021-01-01T00:00:00Z',
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        id: '01234567-89ab-cdef-0123-456789abcdef',
        updated_at: '2021-01-01T00:00:00Z',
        url: 'https://example.com/webhooks',
      },
    ],
  })

export type Webhook = z.infer<typeof WebhookSchema>

export const MemberUserSchema = z
  .object({
    avatar_url: z
      .string()
      .nullable()
      .meta({ description: "The URL of the user's avatar image." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the user was created.' }),
    email: z.email().meta({ description: "The user's email address." }),
    id: z.uuid().meta({ description: "The user's unique identifier." }),
    name: z.string().nullable().meta({ description: "The user's display name." }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the user was last updated.' }),
  })
  .meta({
    description:
      'Information about a user within the Knock dashboard. Not to be confused with an external user (recipient) of a workflow.',
    examples: [
      {
        avatar_url: 'https://www.gravatar.com/avatar/abc123',
        created_at: '2024-01-10T08:00:00Z',
        email: 'jane@example.com',
        id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
        name: 'Jane Doe',
        updated_at: '2024-06-18T12:00:00Z',
      },
    ],
  })

export type MemberUser = z.infer<typeof MemberUserSchema>

export const GoalCompletedEventSchema = z
  .object({
    event_type: z
      .literal('goal_completed')
      .meta({ description: 'The type of event.', examples: ['goal_completed'] }),
  })
  .meta({
    description: "The workflow's attached goal completed.",
    examples: [{ event_type: 'goal_completed' }],
  })

export type GoalCompletedEvent = z.infer<typeof GoalCompletedEventSchema>

export const ExitCriteriaIntegrationSourceEventSchema = z
  .object({
    event_key: z
      .string()
      .meta({ description: 'The name of the event.', examples: ['order.updated'] }),
    event_type: z
      .literal('integration_source')
      .meta({ description: 'The type of event.', examples: ['integration_source'] }),
    integration_source_key: z
      .string()
      .meta({
        description: 'The key of the integration source that emits the event.',
        examples: ['segment'],
      }),
    recipient_path: z
      .string()
      .meta({
        description:
          'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
        examples: ['body.userId'],
      }),
  })
  .meta({
    description: 'An integration source event that exits the run.',
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'body.userId',
      },
    ],
  })

export type ExitCriteriaIntegrationSourceEvent = z.infer<
  typeof ExitCriteriaIntegrationSourceEventSchema
>

export const ExitCriteriaSchema = z
  .array(
    z
      .object({
        event: z
          .union([
            GoalCompletedEventSchema,
            ExitCriteriaIntegrationSourceEventSchema,
            WorkflowWaitForEventAudienceEventSchema,
          ])
          .meta({
            description:
              'The event to track. Supports goal_completed, integration_source, and audience.',
          }),
        match_conditions: z
          .array(ConditionGroupSchema)
          .meta({
            description:
              'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A goal condition: an event plus optional match conditions.' }),
  )
  .max(5)
  .nullable()
  .meta({
    description:
      'Exits in-flight workflow runs when any entry matches. Each entry is a goal condition. At most five entries.',
    examples: [
      [
        { event: { event_type: 'goal_completed' }, match_conditions: [] },
        {
          event: {
            event_key: 'payment.failed',
            event_type: 'integration_source',
            integration_source_key: 'shopify',
            recipient_path: 'body.userId',
          },
          match_conditions: [],
        },
      ],
    ],
  })

export type ExitCriteria = z.infer<typeof ExitCriteriaSchema>

export const AudienceTriggerSchema = z
  .object({
    audience_action_type: z
      .literal('member_added')
      .meta({ description: 'The action type that triggers the workflow.' }),
    audience_key: z
      .string()
      .meta({ description: 'The unique key of the audience that triggers the workflow.' }),
    type: z.literal('audience').meta({ description: 'The trigger event type.' }),
  })
  .meta({
    description:
      'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  })

export type AudienceTrigger = z.infer<typeof AudienceTriggerSchema>

export const TriggerParametersSchema = z
  .object({
    actor: z
      .string()
      .nullable()
      .meta({
        description: 'A liquid template string that will be evaluated to determine the actor.',
      })
      .exactOptional(),
    cancellation_key: z
      .string()
      .nullable()
      .meta({
        description:
          'A liquid template string that will be evaluated to determine the cancellation key.',
      })
      .exactOptional(),
    data: z
      .string()
      .nullable()
      .meta({
        description:
          'A liquid template string that will be evaluated and passed as the data payload.',
      })
      .exactOptional(),
    recipients: z
      .string()
      .nullable()
      .meta({
        description: 'A liquid template string that will be evaluated to determine recipients.',
      })
      .exactOptional(),
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'A liquid template string that will be evaluated to determine the tenant.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'Optional parameters to customize the triggered workflow run.',
    examples: [
      {
        actor: '{{ event.actorId }}',
        data: '{{ event.data }}',
        recipients: '[{{ event.userId }}]',
      },
    ],
  })

export type TriggerParameters = z.infer<typeof TriggerParametersSchema>

export const SourceEventTriggerSchema = z
  .object({
    event_name: z
      .string()
      .meta({ description: 'The name of the event that triggers the workflow.' }),
    event_type: z
      .literal('track')
      .meta({ description: "The type of event. Currently only 'track' is supported." }),
    integration_source_id: z
      .uuid()
      .meta({ description: 'The ID of the integration source that emits the event.' }),
    trigger_parameters: TriggerParametersSchema.exactOptional(),
    type: z.literal('source_event').meta({ description: 'The trigger event type.' }),
  })
  .meta({
    description:
      'A source event trigger that triggers the workflow when an event is received from an integration source. Read more in the [docs](https://docs.knock.app/integrations/sources/streams).',
    examples: [
      {
        event_name: 'user.signed_up',
        event_type: 'track',
        integration_source_id: '123e4567-e89b-12d3-a456-426614174000',
        trigger_parameters: { data: '{{ event.data }}', recipients: '[{{ event.userId }}]' },
        type: 'source_event',
      },
    ],
  })

export type SourceEventTrigger = z.infer<typeof SourceEventTriggerSchema>

export const WorkflowTriggerEventsSchema = z
  .xor([
    z.intersection(AudienceTriggerSchema, z.object({ type: z.literal('audience') })),
    z.intersection(SourceEventTriggerSchema, z.object({ type: z.literal('source_event') })),
  ])
  .meta({
    description:
      'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  })

export type WorkflowTriggerEvents = z.infer<typeof WorkflowTriggerEventsSchema>

export const ShowWorkflowResponseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
      }),
    categories: z
      .array(z.string())
      .meta({
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was created. (read-only).' }),
    created_by: z
      .union([MemberUserSchema, z.any().nullable()])
      .meta({
        description:
          'Information about the user who created the workflow. Only included in detailed views. (read-only).',
      })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was deleted. (read-only).' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The slug of the environment in which the workflow exists. (read-only).',
      }),
    exit_criteria: ExitCriteriaSchema.exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the workflow. Must be at maximum 255 characters in length.',
      }),
    settings: z
      .object({
        is_commercial: z
          .boolean()
          .meta({
            description: 'Whether the workflow is commercial. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
        override_preferences: z
          .boolean()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'A map of workflow settings.' })
      .exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: z
      .array(WorkflowStepSchema)
      .meta({ description: 'A list of workflow step objects in the workflow.' }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      })
      .exactOptional(),
    trigger_data_json_schema: z
      .any()
      .meta({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      })
      .exactOptional(),
    trigger_events: z
      .array(WorkflowTriggerEventsSchema)
      .meta({
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      })
      .exactOptional(),
    trigger_frequency: z
      .enum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'])
      .meta({
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        examples: ['every_trigger'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was last updated. (read-only).' }),
    updated_by: z
      .union([MemberUserSchema, z.any().nullable()])
      .meta({
        description:
          'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
      })
      .exactOptional(),
    valid: z
      .boolean()
      .meta({
        description: 'Whether the workflow and its steps are in a valid state. (read-only).',
      }),
  })
  .meta({
    description: 'A workflow object.',
    examples: [
      {
        active: false,
        categories: ['marketing', 'black-friday'],
        conditions: {
          all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
        },
        created_at: '2022-12-16T19:07:50.027113Z',
        created_by: { email: 'john@example.com', id: 'user_123', name: 'John Doe' },
        description: 'This is a dummy workflow for demo purposes.',
        environment: 'development',
        key: 'december-16-demo',
        name: 'december-16-demo',
        settings: { override_preferences: true },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        steps: [
          {
            channel_key: 'in-app-feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        trigger_data_json_schema: {
          properties: { name: { type: 'string' } },
          required: ['name'],
          type: 'object',
        },
        trigger_frequency: 'every_trigger',
        updated_at: '2023-02-08T22:15:19.846681Z',
        updated_by: { email: 'jane@example.com', id: 'user_456', name: 'Jane Smith' },
        valid: true,
      },
    ],
  })

export type ShowWorkflowResponse = z.infer<typeof ShowWorkflowResponseSchema>

export const StaticAudienceRequestSchema = z
  .object({
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'A description of the audience.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the audience.' }),
    type: z
      .literal('static')
      .meta({ description: 'The type of audience. Set to `static` for static audiences.' }),
  })
  .meta({
    description: 'Request body for creating/updating a static audience.',
    examples: [
      { description: 'Manually managed list of beta testers', name: 'Beta users', type: 'static' },
    ],
  })

export type StaticAudienceRequest = z.infer<typeof StaticAudienceRequestSchema>

export const AudienceConditionSchema = z
  .object({
    argument: z
      .string()
      .nullable()
      .meta({
        description:
          'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
        examples: ['premium'],
      })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
        examples: ['equal_to'],
      }),
    property: z
      .string()
      .meta({
        description:
          'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
        examples: ['recipient.plan'],
      }),
  })
  .meta({
    description: 'A condition to evaluate for audience membership.',
    examples: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
  })

export type AudienceCondition = z.infer<typeof AudienceConditionSchema>

export const DynamicAudienceRequestSchema = z
  .object({
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'A description of the audience.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the audience.' }),
    segments: z
      .array(
        z.object({
          conditions: z
            .array(AudienceConditionSchema)
            .max(10)
            .meta({
              description:
                'A list of conditions within this segment, joined by AND. At most 10 conditions.',
            }),
        }),
      )
      .max(10)
      .meta({
        description:
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR. At most 10 segments.',
      })
      .exactOptional(),
    type: z
      .literal('dynamic')
      .meta({ description: 'The type of audience. Set to `dynamic` for dynamic audiences.' }),
  })
  .meta({
    description: 'Request body for creating/updating a dynamic audience.',
    examples: [
      {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    ],
  })

export type DynamicAudienceRequest = z.infer<typeof DynamicAudienceRequestSchema>

export const AudienceRequestSchema = z
  .xor([
    z.intersection(StaticAudienceRequestSchema, z.object({ type: z.literal('static') })),
    z.intersection(DynamicAudienceRequestSchema, z.object({ type: z.literal('dynamic') })),
  ])
  .meta({
    description:
      'An audience object with attributes to create or update an audience. Use `type: static` for audiences with explicitly managed members, or `type: dynamic` for audiences with segment-based membership.',
    examples: [
      {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    ],
  })

export type AudienceRequest = z.infer<typeof AudienceRequestSchema>

export const InlineIdentifyUserRequestSchema = z
  .strictObject({
    email: z
      .string()
      .nullable()
      .meta({ description: 'The email address to set on the user.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the user.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The display name to set on the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
    examples: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
  })

export type InlineIdentifyUserRequest = z.infer<typeof InlineIdentifyUserRequestSchema>

export const WorkflowSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
      }),
    categories: z
      .array(z.string())
      .meta({
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was created. (read-only).' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was deleted. (read-only).' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The slug of the environment in which the workflow exists. (read-only).',
      }),
    exit_criteria: ExitCriteriaSchema.exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the workflow. Must be at maximum 255 characters in length.',
      }),
    settings: z
      .object({
        is_commercial: z
          .boolean()
          .meta({
            description: 'Whether the workflow is commercial. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
        override_preferences: z
          .boolean()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'A map of workflow settings.' })
      .exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: z
      .array(WorkflowStepSchema)
      .meta({ description: 'A list of workflow step objects in the workflow.' }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      })
      .exactOptional(),
    trigger_data_json_schema: z
      .any()
      .meta({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      })
      .exactOptional(),
    trigger_events: z
      .array(WorkflowTriggerEventsSchema)
      .meta({
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      })
      .exactOptional(),
    trigger_frequency: z
      .enum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'])
      .meta({
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        examples: ['every_trigger'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the workflow was last updated. (read-only).' }),
    valid: z
      .boolean()
      .meta({
        description: 'Whether the workflow and its steps are in a valid state. (read-only).',
      }),
  })
  .meta({
    description:
      'A workflow object. Read more in the [docs](https://docs.knock.app/concepts/workflows).',
    examples: [
      {
        active: false,
        categories: ['marketing', 'black-friday'],
        conditions: {
          all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
        },
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'This is a dummy workflow for demo purposes.',
        environment: 'development',
        key: 'december-16-demo',
        name: 'december-16-demo',
        settings: { override_preferences: true },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        steps: [
          {
            channel_key: 'in-app-feed',
            channel_type: 'in_app_feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ data.onboarding_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
            },
            type: 'channel',
          },
          { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
          {
            channel_key: 'postmark',
            channel_type: 'email',
            ref: 'email_1',
            template: {
              html_body:
                "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
              settings: { layout_key: 'default' },
              subject: 'Welcome to {{ vars.app_name }}!',
            },
            type: 'channel',
          },
        ],
        tags: ['onboarding', 'growth'],
        trigger_data_json_schema: {
          properties: { onboarding_url: { type: 'string' } },
          required: ['onboarding_url'],
          type: 'object',
        },
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
        trigger_frequency: 'every_trigger',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    ],
  })

export type Workflow = z.infer<typeof WorkflowSchema>

export const WarehouseSyncChangeTrackingSchema = z
  .object({
    is_deleted_column: z
      .string()
      .nullable()
      .meta({
        description:
          'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
      })
      .exactOptional(),
    last_modified_column: z
      .string()
      .nullable()
      .meta({
        description:
          'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'How the sync detects changed and deleted rows.',
    examples: [{ is_deleted_column: 'is_deleted', last_modified_column: 'updated_at' }],
  })

export type WarehouseSyncChangeTracking = z.infer<typeof WarehouseSyncChangeTrackingSchema>

export const WarehouseSyncMappingSchema = z
  .object({
    on_null: z
      .enum(['set_null', 'preserve'])
      .default('set_null')
      .meta({
        description:
          'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
      })
      .exactOptional(),
    source_column: z
      .string()
      .meta({
        description:
          'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
      }),
    target_field: z.string().meta({ description: 'The Knock field to write the value to.' }),
  })
  .meta({
    description: 'Maps one column from the warehouse to one field in Knock.',
    examples: [{ on_null: 'set_null', source_column: 'email', target_field: 'email' }],
  })

export type WarehouseSyncMapping = z.infer<typeof WarehouseSyncMappingSchema>

export const WarehouseSyncSourceSchema = z
  .object({
    mode: z
      .enum(['relation', 'sql'])
      .meta({ description: 'Whether the sync reads a table or view, or a SQL query.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the table or view. Required when `mode` is `relation`.' })
      .exactOptional(),
    query: z
      .string()
      .nullable()
      .meta({ description: 'The SQL query to read. Required when `mode` is `sql`.' })
      .exactOptional(),
    schema: z
      .string()
      .nullable()
      .meta({ description: 'The schema of the table or view. Required when `mode` is `relation`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
    examples: [{ mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' }],
  })

export type WarehouseSyncSource = z.infer<typeof WarehouseSyncSourceSchema>

export const WarehouseSyncTargetSchema = z
  .object({
    audience_key: z
      .string()
      .nullable()
      .meta({ description: 'The key of the static audience the rows become members of.' })
      .exactOptional(),
    collection: z
      .string()
      .nullable()
      .meta({ description: 'The object collection the rows are written to.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
    examples: [{ collection: 'projects' }],
  })

export type WarehouseSyncTarget = z.infer<typeof WarehouseSyncTargetSchema>

export const WarehouseSyncSchema = z
  .object({
    change_tracking: WarehouseSyncChangeTrackingSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the sync was created. (read-only).' }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional description of the sync. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Whether the sync runs on its schedule.' }),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment the sync belongs to. (read-only).' }),
    frequency_minutes: z
      .union([
        z.literal(10),
        z.literal(15),
        z.literal(60),
        z.literal(360),
        z.literal(720),
        z.literal(1440),
      ])
      .meta({ description: 'How often the sync runs, in minutes.' }),
    has_unpublished_changes: z
      .boolean()
      .meta({ description: "Whether the sync has a draft that hasn't been published." }),
    key: z.string().meta({ description: 'The unique key of the sync in its environment.' }),
    last_failure: z
      .object({
        message: z.string().meta({ description: 'What went wrong.' }).exactOptional(),
        stage: z
          .enum(['extract', 'load', 'apply'])
          .meta({
            description:
              'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The last run failure, cleared when a run succeeds.' })
      .exactOptional(),
    last_published_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the sync was last published.' })
      .exactOptional(),
    mappings: z
      .array(WarehouseSyncMappingSchema)
      .meta({ description: 'How columns map to Knock fields.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
    primary_key_column: z
      .string()
      .nullable()
      .meta({ description: 'The column that uniquely identifies each row.' })
      .exactOptional(),
    publish_error: z
      .string()
      .nullable()
      .meta({ description: "Why the last publish didn't go live, when it failed." })
      .exactOptional(),
    sha: z.string().meta({ description: "The SHA hash of the sync's definition. (read-only)." }),
    source: WarehouseSyncSourceSchema.exactOptional(),
    status: z
      .enum(['draft', 'publishing', 'delivery_failed', 'paused', 'needs_attention', 'live'])
      .meta({ description: 'The status of the sync.' }),
    target: WarehouseSyncTargetSchema.exactOptional(),
    target_type: z
      .enum(['user', 'tenant', 'object', 'static_audience_membership', 'subscription'])
      .meta({ description: "What each row becomes in Knock. Can't change after creation." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the returned version was saved. (read-only).' }),
    version_id: z
      .uuid()
      .meta({
        description:
          'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
      }),
    warehouse_key: z
      .string()
      .meta({
        description: "The key of the warehouse the sync reads from. Can't change after creation.",
      }),
  })
  .meta({
    description:
      'A warehouse sync reads rows from a warehouse on a schedule and writes them to Knock as users, tenants, objects, audience members, or subscriptions.',
    examples: [
      {
        change_tracking: { last_modified_column: 'updated_at' },
        created_at: '2026-10-01T12:00:00Z',
        description: 'Syncs users from the analytics warehouse',
        enabled: true,
        environment: 'development',
        frequency_minutes: 60,
        has_unpublished_changes: false,
        key: 'users',
        last_failure: null,
        last_published_at: '2026-11-01T12:00:00Z',
        mappings: [
          { on_null: 'set_null', source_column: 'id', target_field: 'id' },
          { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          { on_null: 'preserve', source_column: 'name', target_field: 'name' },
        ],
        name: 'Users',
        primary_key_column: 'id',
        publish_error: null,
        sha: 'abc123def456',
        source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
        status: 'live',
        target: null,
        target_type: 'user',
        updated_at: '2026-11-01T12:00:00Z',
        version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
        warehouse_key: 'analytics',
      },
    ],
  })

export type WarehouseSync = z.infer<typeof WarehouseSyncSchema>

export const GoalResourceAttachmentSchema = z
  .object({
    attribution_window_days: z
      .int()
      .min(1)
      .max(30)
      .meta({
        description:
          'The number of days after a message is sent in which a goal completion is attributed to it.',
      }),
    goal_key: z.string().meta({ description: 'The key of the attached goal.' }),
    resource_key: z.string().meta({ description: 'The key of the workflow, guide, or broadcast.' }),
    resource_type: z
      .enum(['workflow', 'guide', 'broadcast'])
      .meta({ description: 'The type of resource the goal is attached to.' }),
  })
  .meta({
    description:
      'A goal attached to a workflow, guide, or broadcast in one environment. An attachment goes live without a commit.',
    examples: [
      {
        attribution_window_days: 7,
        goal_key: 'trial-conversion',
        resource_key: 'trial-onboarding',
        resource_type: 'workflow',
      },
    ],
  })

export type GoalResourceAttachment = z.infer<typeof GoalResourceAttachmentSchema>

export const VariableSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the variable.' })
      .exactOptional(),
    environment_values: z
      .record(z.string(), z.string().nullable())
      .meta({
        description:
          'A map of environment slugs to their override values. Only present for project-scoped responses.',
      })
      .exactOptional(),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the variable was created.' }),
    key: z.string().meta({ description: 'The key of the variable.' }),
    type: z
      .enum(['public', 'secret'])
      .default('public')
      .meta({ description: 'The type of the variable.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the variable was last updated.' }),
    value: z
      .string()
      .nullable()
      .meta({
        description: 'The default value of the variable. For secret variables, this is obfuscated.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An environment variable object.',
    examples: [
      {
        description: 'This is a description of my variable.',
        environment_values: { development: 'dev_value', production: 'prod_value' },
        inserted_at: '2021-01-01T00:00:00Z',
        key: 'my_variable',
        type: 'public',
        updated_at: '2021-01-01T00:00:00Z',
        value: 'my_value',
      },
    ],
  })

export type Variable = z.infer<typeof VariableSchema>

export const PaginatedVariableResponseSchema = z
  .object({
    entries: z.array(VariableSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Variable. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            description: 'This is a description of my variable.',
            environment_values: { development: 'dev_value', production: 'prod_value' },
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my_variable',
            type: 'public',
            updated_at: '2021-01-01T00:00:00Z',
            value: 'my_value',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedVariableResponse = z.infer<typeof PaginatedVariableResponseSchema>

export const WarehouseSchema = z
  .object({
    connection_error: z
      .any()
      .nullable()
      .meta({
        description:
          'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
      })
      .exactOptional(),
    connection_settings: z
      .any()
      .nullable()
      .meta({
        description:
          'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
      })
      .exactOptional(),
    connection_status: z
      .enum([
        'not_configured',
        'key_not_installed',
        'failed',
        'connecting',
        'untested',
        'connected',
      ])
      .meta({ description: "The status of the warehouse's connection." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the warehouse was created.' }),
    key: z.string().meta({ description: 'The unique key of the warehouse.' }),
    last_tested_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the connection was last tested.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the warehouse.' }),
    type: z
      .enum(['redshift', 'snowflake', 'postgres', 'bigquery'])
      .meta({ description: 'The type of data warehouse.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the warehouse was last updated.' }),
  })
  .meta({
    description:
      'A warehouse is one database in your data warehouse that Knock reads from. Warehouses belong to the project and are shared by every environment.',
    examples: [
      {
        connection_error: null,
        connection_settings: {
          database: 'ANALYTICS',
          host: 'acme.snowflakecomputing.com',
          port: 443,
          username: 'KNOCK',
        },
        connection_status: 'connected',
        created_at: '2026-10-01T12:00:00Z',
        key: 'analytics',
        last_tested_at: '2026-11-01T12:00:00Z',
        name: 'Analytics',
        type: 'snowflake',
        updated_at: '2026-11-01T12:00:00Z',
      },
    ],
  })

export type Warehouse = z.infer<typeof WarehouseSchema>

export const DetachGoalResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the detach operation.', examples: ['success'] }),
  })
  .meta({ description: 'The response from detaching a goal.', examples: [{ result: 'success' }] })

export type DetachGoalResponse = z.infer<typeof DetachGoalResponseSchema>

export const WrappedTranslationResponseSchema = z
  .object({ translation: TranslationSchema })
  .meta({
    description: 'Wraps the Translation response under the `translation` key.',
    examples: [
      {
        translation: {
          content: '{"hello":"Hello, world!"}',
          format: 'json',
          inserted_at: '2021-01-01T00:00:00Z',
          locale_code: 'en',
          namespace: 'my_app',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedTranslationResponse = z.infer<typeof WrappedTranslationResponseSchema>

export const WorkflowBranchStepBranchSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({ description: 'A set of conditions to be evaluated for this branch.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the branch.', examples: ['The name of the branch.'] })
      .exactOptional(),
    steps: z
      .array(WorkflowStepSchema)
      .meta({ description: 'A list of steps that will be executed if the branch is chosen.' })
      .exactOptional(),
    terminates: z
      .boolean()
      .meta({
        description:
          'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A branch in a branch step.',
    examples: [
      {
        conditions: {
          all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
        },
        name: 'Pro plan',
        steps: [],
        terminates: false,
      },
    ],
  })

export type WorkflowBranchStepBranch = z.infer<typeof WorkflowBranchStepBranchSchema>

export const WrappedEmailLayoutRequestRequestSchema = z
  .object({ email_layout: EmailLayoutRequestSchema })
  .meta({
    description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
    examples: [
      {
        email_layout: {
          branding_overrides: {
            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
            dark_primary_color: '#1A1A2E',
            dark_primary_color_contrast: '#FFFFFF',
            primary_color: '#4F46E5',
            primary_color_contrast: '#FFFFFF',
          },
          footer_links: [{ text: 'Example', url: 'http://example.com' }],
          html_layout: '<html><body>Hello, world!</body></html>',
          name: 'Transactional',
          text_layout: 'Hello, world!',
        },
      },
    ],
  })

export type WrappedEmailLayoutRequestRequest = z.infer<
  typeof WrappedEmailLayoutRequestRequestSchema
>

export const ChannelGroupRuleRequestSchema = z
  .object({
    argument: z
      .string()
      .nullable()
      .meta({
        description:
          'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
      })
      .exactOptional(),
    channel_key: z.string().meta({ description: 'The key of the channel this rule applies to.' }),
    index: z
      .int()
      .meta({ description: 'The order index of this rule within the channel group.' })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
        examples: ['equal_to'],
      })
      .exactOptional(),
    rule_type: z
      .enum(['if', 'unless', 'always'])
      .meta({
        description:
          'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      }),
    variable: z
      .string()
      .nullable()
      .meta({
        description:
          'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A rule that determines if a channel should be executed as part of a channel group.',
    examples: [{ channel_key: 'email-channel', index: 0, rule_type: 'always' }],
  })

export type ChannelGroupRuleRequest = z.infer<typeof ChannelGroupRuleRequestSchema>

export const ChannelGroupRequestSchema = z
  .object({
    channel_rules: z
      .array(ChannelGroupRuleRequestSchema)
      .meta({ description: 'Rules for determining which channels should be used.' })
      .exactOptional(),
    channel_type: z
      .enum(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'])
      .meta({ description: 'The type of channels contained in this group.' }),
    name: z.string().meta({ description: 'The human-readable name of the channel group.' }),
    operator: z
      .enum(['any', 'all'])
      .meta({
        description:
          "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
      })
      .exactOptional(),
    visible_in: z
      .array(z.enum(['workflow', 'broadcast']))
      .meta({
        description:
          'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to create or update a channel group.',
    examples: [
      {
        channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
        channel_type: 'push',
        name: 'Push Notification Group',
        operator: 'any',
      },
    ],
  })

export type ChannelGroupRequest = z.infer<typeof ChannelGroupRequestSchema>

export const WrappedChannelGroupRequestRequestSchema = z
  .object({ channel_group: ChannelGroupRequestSchema })
  .meta({
    description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
    examples: [
      {
        channel_group: {
          channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
          channel_type: 'push',
          name: 'Push Notification Group',
          operator: 'any',
        },
      },
    ],
  })

export type WrappedChannelGroupRequestRequest = z.infer<
  typeof WrappedChannelGroupRequestRequestSchema
>

export const StaticAudienceSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the audience was created.' }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'A description of the audience.' })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the audience exists.' }),
    key: z.string().meta({ description: 'The unique key of the audience.' }),
    name: z.string().meta({ description: 'The name of the audience.' }),
    sha: z
      .string()
      .nullable()
      .meta({ description: 'The SHA hash of the audience data.' })
      .exactOptional(),
    type: z
      .literal('static')
      .meta({ description: 'The type of audience. Always `static` for static audiences.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the audience was last updated.' }),
  })
  .meta({
    description: 'A static audience where members are explicitly added or removed via the API.',
    examples: [
      {
        created_at: '2024-01-15T10:30:00Z',
        description: 'Users participating in the beta program.',
        environment: 'development',
        key: 'beta-testers',
        name: 'Beta testers',
        sha: 'a1b2c3d4e5f6',
        type: 'static',
        updated_at: '2024-06-20T14:45:00Z',
      },
    ],
  })

export type StaticAudience = z.infer<typeof StaticAudienceSchema>

export const DynamicAudienceSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the audience was created.' }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'A description of the audience.' })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the audience exists.' }),
    key: z.string().meta({ description: 'The unique key of the audience.' }),
    name: z.string().meta({ description: 'The name of the audience.' }),
    segments: z
      .array(
        z.object({
          conditions: z
            .array(AudienceConditionSchema)
            .meta({ description: 'A list of conditions within this segment, joined by AND.' }),
        }),
      )
      .meta({
        description:
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
      }),
    sha: z
      .string()
      .nullable()
      .meta({ description: 'The SHA hash of the audience data.' })
      .exactOptional(),
    type: z
      .literal('dynamic')
      .meta({ description: 'The type of audience. Always `dynamic` for dynamic audiences.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the audience was last updated.' }),
  })
  .meta({
    description:
      'A dynamic audience where membership is determined by segment conditions evaluated at runtime.',
    examples: [
      {
        created_at: '2024-01-15T10:30:00Z',
        description: 'Customers who signed up in the last 30 days.',
        environment: 'development',
        key: 'new-customers',
        name: 'New customers',
        segments: [
          {
            conditions: [
              {
                argument: '30_days_ago',
                operator: 'greater_than',
                property: 'recipient.created_at',
              },
            ],
          },
        ],
        sha: 'a1b2c3d4e5f6',
        type: 'dynamic',
        updated_at: '2024-06-20T14:45:00Z',
      },
    ],
  })

export type DynamicAudience = z.infer<typeof DynamicAudienceSchema>

export const AudienceSchema = z
  .xor([
    z.intersection(StaticAudienceSchema, z.object({ type: z.literal('static') })),
    z.intersection(DynamicAudienceSchema, z.object({ type: z.literal('dynamic') })),
  ])
  .meta({
    description:
      'An audience defines a set of users that can be targeted for notifications. Can be either a `StaticAudience` (members explicitly added/removed) or a `DynamicAudience` (members determined by segment conditions).',
    examples: [
      {
        created_at: '2024-01-15T10:30:00Z',
        description: 'Customers who signed up in the last 30 days.',
        environment: 'development',
        key: 'new-customers',
        name: 'New customers',
        segments: [
          {
            conditions: [
              {
                argument: '30_days_ago',
                operator: 'greater_than',
                property: 'recipient.created_at',
              },
            ],
          },
        ],
        sha: 'a1b2c3d4e5f6',
        type: 'dynamic',
        updated_at: '2024-06-20T14:45:00Z',
      },
    ],
  })

export type Audience = z.infer<typeof AudienceSchema>

export const PaginatedAudienceResponseSchema = z
  .object({
    entries: z.array(AudienceSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Audience. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedAudienceResponse = z.infer<typeof PaginatedAudienceResponseSchema>

export const RequestTemplateQueryParamsSchema = z
  .xor([
    z
      .string()
      .meta({
        description:
          'A template string that should resolve to a JSON object representing the query params.',
        examples: ['{{ data.request_query_params }}'],
      }),
    z
      .array(
        z.object({
          key: z.string().meta({ description: 'The key of the query param.', examples: ['key'] }),
          value: z
            .string()
            .meta({ description: 'The value of the query param.', examples: ['value'] }),
        }),
      )
      .meta({
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        examples: [[{ key: 'key', value: 'value' }]],
      }),
  ])
  .meta({
    description:
      'The query params of the request. Can be a template string or a list of key-value pairs.',
    examples: [[{ key: 'key', value: 'value' }]],
  })

export type RequestTemplateQueryParams = z.infer<typeof RequestTemplateQueryParamsSchema>

export const EnvironmentDefaultsPreferenceSetSchema = z
  .object({
    categories: z
      .object({})
      .meta({
        description:
          'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
      })
      .exactOptional(),
    channel_types: z
      .object({})
      .meta({
        description:
          'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
      })
      .exactOptional(),
    channels: z
      .object({})
      .meta({
        description: 'A map of channel ID to a boolean or an object containing `conditions`.',
      })
      .exactOptional(),
    commercial_subscribed: z
      .xor([z.boolean(), z.object({})])
      .meta({
        description:
          'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
      })
      .exactOptional(),
    workflows: z
      .object({})
      .meta({
        description:
          'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A preference set applied to every recipient in the environment unless the recipient overrides it. The `__persistence_strategy__` and `__strategy__` keys are not supported, because defaults are always replaced in full.',
    examples: [
      {
        categories: {
          marketing: false,
          transactional: { channel_types: { email: true, push: true } },
        },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
    ],
  })

export type EnvironmentDefaultsPreferenceSet = z.infer<
  typeof EnvironmentDefaultsPreferenceSetSchema
>

export const WarehouseSyncRunSchema = z
  .object({
    ended_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the run ended.' })
      .exactOptional(),
    error: z
      .object({
        message: z.string().meta({ description: 'What went wrong.' }).exactOptional(),
        stage: z
          .enum(['extract', 'load', 'apply'])
          .meta({ description: 'Where the run failed.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Why the run failed.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the run.' }),
    load_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
      })
      .exactOptional(),
    records_errored: z
      .int()
      .nullable()
      .meta({ description: 'How many rows failed before reaching Knock.' })
      .exactOptional(),
    records_processed: z
      .int()
      .nullable()
      .meta({ description: 'How many changed rows were read from the warehouse.' })
      .exactOptional(),
    rows_applied: z
      .int()
      .nullable()
      .meta({ description: 'How many rows were applied in Knock.' })
      .exactOptional(),
    rows_failed: z
      .int()
      .nullable()
      .meta({ description: 'How many rows failed to apply in Knock.' })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the run started.' })
      .exactOptional(),
    status: z
      .enum(['running', 'completed', 'completed_with_errors', 'failed'])
      .meta({ description: 'The status of the run.' }),
    submitted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the run was queued.' })
      .exactOptional(),
  })
  .meta({
    description:
      'One run of a warehouse sync: reading changed rows from the warehouse, then applying them in Knock.',
    examples: [
      {
        ended_at: '2026-11-01T12:02:30Z',
        error: null,
        id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
        load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
        records_errored: 0,
        records_processed: 1200,
        rows_applied: 1200,
        rows_failed: 0,
        started_at: '2026-11-01T12:00:05Z',
        status: 'completed',
        submitted_at: '2026-11-01T12:00:00Z',
      },
    ],
  })

export type WarehouseSyncRun = z.infer<typeof WarehouseSyncRunSchema>

export const CloneGoalRequestSchema = z
  .object({
    environment: z.string().meta({ description: 'The destination environment slug.' }),
    key: z.string().meta({ description: 'The key for the cloned goal.' }),
    name: z.string().meta({ description: 'The name for the cloned goal.' }),
  })
  .meta({
    description: 'The destination key, name, and environment for the cloned goal.',
    examples: [
      { environment: 'production', key: 'trial-conversion-copy', name: 'Trial Conversion Copy' },
    ],
  })

export type CloneGoalRequest = z.infer<typeof CloneGoalRequestSchema>

export const WrappedCloneGoalRequestRequestSchema = z
  .object({ clone: CloneGoalRequestSchema })
  .meta({
    description: 'Wraps the CloneGoalRequest request under the clone key.',
    examples: [
      {
        clone: {
          environment: 'production',
          key: 'trial-conversion-copy',
          name: 'Trial Conversion Copy',
        },
      },
    ],
  })

export type WrappedCloneGoalRequestRequest = z.infer<typeof WrappedCloneGoalRequestRequestSchema>

export const CreateEnvironmentRequestSchema = z
  .object({
    hide_pii_data: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      })
      .exactOptional(),
    label_color: z
      .string()
      .nullable()
      .meta({
        description:
          'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
      })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description:
          "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
      }),
    preceding_environment: z
      .string()
      .nullable()
      .meta({
        description:
          'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to create an environment.',
    examples: [
      {
        hide_pii_data: false,
        label_color: '#14B8A7',
        name: 'Staging',
        preceding_environment: 'development',
      },
    ],
  })

export type CreateEnvironmentRequest = z.infer<typeof CreateEnvironmentRequestSchema>

export const WarehouseSyncRequestSchema = z
  .object({
    change_tracking: WarehouseSyncChangeTrackingSchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional description of the sync. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    mappings: z
      .array(WarehouseSyncMappingSchema)
      .meta({ description: 'How columns map to Knock fields.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
      })
      .exactOptional(),
    primary_key_column: z
      .string()
      .nullable()
      .meta({ description: 'The column that uniquely identifies each row.' })
      .exactOptional(),
    source: WarehouseSyncSourceSchema.exactOptional(),
    target: WarehouseSyncTargetSchema.exactOptional(),
    target_type: z
      .enum(['user', 'tenant', 'object', 'static_audience_membership', 'subscription'])
      .meta({ description: "What each row becomes in Knock. Can't change after creation." })
      .exactOptional(),
    version_id: z
      .uuid()
      .meta({
        description:
          "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
      })
      .exactOptional(),
    warehouse_key: z
      .string()
      .meta({
        description: "The key of the warehouse the sync reads from. Can't change after creation.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A warehouse sync payload for upsert or validate. Fields left out keep their current values. `warehouse_key`, `target_type`, and `target` are required to create a sync and can't change after. Change `enabled` and `frequency_minutes` with the settings endpoint.",
    examples: [
      {
        change_tracking: { last_modified_column: 'updated_at' },
        mappings: [
          { on_null: 'set_null', source_column: 'id', target_field: 'id' },
          { on_null: 'set_null', source_column: 'email', target_field: 'email' },
        ],
        name: 'Users',
        primary_key_column: 'id',
        source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
        target_type: 'user',
        warehouse_key: 'analytics',
      },
    ],
  })

export type WarehouseSyncRequest = z.infer<typeof WarehouseSyncRequestSchema>

export const WrappedWarehouseSyncRequestResponseSchema = z
  .object({ warehouse_sync: WarehouseSyncRequestSchema })
  .meta({
    description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
    ],
  })

export type WrappedWarehouseSyncRequestResponse = z.infer<
  typeof WrappedWarehouseSyncRequestResponseSchema
>

export const BroadcastSchema = z
  .object({
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the broadcast was archived.' })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({ description: 'A list of categories that the broadcast belongs to.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the broadcast was created. (read-only).' }),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The slug of the environment in which the broadcast exists. (read-only).',
      }),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
      }),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the broadcast is scheduled to be sent.' })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the broadcast was sent. (read-only).' })
      .exactOptional(),
    settings: z
      .object({
        is_commercial: z
          .boolean()
          .meta({
            description: 'Whether the broadcast is commercial. Defaults to true.',
            examples: [true],
          })
          .exactOptional(),
        override_preferences: z
          .boolean()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'A map of broadcast settings.' })
      .exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the workflow data. (read-only).' }),
    status: z
      .enum(['draft', 'scheduled', 'sent'])
      .meta({
        description: 'The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.',
      }),
    steps: z
      .array(
        z
          .union([
            WorkflowWebhookStepSchema,
            WorkflowInAppFeedStepSchema,
            WorkflowInAppGuideStepSchema,
            WorkflowChatStepSchema,
            WorkflowSmsStepSchema,
            WorkflowPushStepSchema,
            WorkflowEmailStepSchema,
            WorkflowBranchStepSchema,
            WorkflowDelayStepSchema,
            WorkflowRandomCohortStepSchema,
          ])
          .meta({
            description:
              'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
          }),
      )
      .meta({
        description:
          'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      }),
    tags: z
      .array(z.string())
      .meta({
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      })
      .exactOptional(),
    target_audience_key: z
      .string()
      .meta({ description: 'The key of the audience to target for this broadcast.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the broadcast was last updated. (read-only).' }),
    valid: z
      .boolean()
      .meta({
        description: 'Whether the broadcast and its steps are in a valid state. (read-only).',
      }),
  })
  .meta({
    description: 'A broadcast object.',
    examples: [
      {
        categories: ['marketing', 'promotions'],
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'Holiday promotion broadcast for December',
        environment: 'development',
        key: 'december-promotion',
        name: 'December Promotion',
        scheduled_at: null,
        sent_at: null,
        settings: { is_commercial: true, override_preferences: false },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        status: 'draft',
        steps: [
          {
            channel_key: 'in-app-feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        tags: ['in-review'],
        target_audience_key: 'premium-users',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    ],
  })

export type Broadcast = z.infer<typeof BroadcastSchema>

export const PaginatedBroadcastResponseSchema = z
  .object({
    entries: z.array(BroadcastSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Broadcast. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedBroadcastResponse = z.infer<typeof PaginatedBroadcastResponseSchema>

export const EmailLayoutSchema = z
  .object({
    branding_overrides: BrandingOverridesSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the email layout was created.' }),
    environment: z
      .string()
      .meta({ description: 'The environment of the email layout.' })
      .exactOptional(),
    footer_links: z
      .array(
        z.object({
          text: z.string().meta({ description: 'The text to display as the link.' }),
          url: z.string().meta({ description: 'The URL to link to.' }),
        }),
      )
      .meta({
        description: 'A list of one or more items to show in the footer of the email layout.',
      })
      .exactOptional(),
    html_layout: z
      .string()
      .meta({ description: 'The complete HTML or MJML content of the email layout.' }),
    is_mjml: z
      .boolean()
      .meta({
        description:
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
      })
      .exactOptional(),
    key: z.string().meta({ description: 'The unique key for this email layout.' }),
    name: z.string().meta({ description: 'The human-readable name of this email layout.' }),
    sha: z.string().meta({ description: 'The SHA of the email layout.' }),
    text_layout: z
      .string()
      .meta({ description: 'The complete plaintext content of the email layout.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the email layout was last updated.' })
      .exactOptional(),
  })
  .meta({
    description: 'A versioned email layout used within an environment.',
    examples: [
      {
        branding_overrides: {
          dark_logo_url: 'https://cdn.example.com/logo-dark.png',
          dark_primary_color: '#1A1A2E',
          dark_primary_color_contrast: '#FFFFFF',
          primary_color: '#4F46E5',
          primary_color_contrast: '#FFFFFF',
        },
        created_at: '2021-01-01T00:00:00Z',
        environment: 'development',
        footer_links: [{ text: 'Example', url: 'http://example.com' }],
        html_layout: '<html><body>Hello, world!</body></html>',
        key: 'transactional',
        name: 'Transactional',
        sha: '1234567890',
        text_layout: 'Hello, world!',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type EmailLayout = z.infer<typeof EmailLayoutSchema>

export const PaginatedEmailLayoutResponseSchema = z
  .object({
    entries: z.array(EmailLayoutSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of EmailLayout. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedEmailLayoutResponse = z.infer<typeof PaginatedEmailLayoutResponseSchema>

export const WrappedBroadcastResponseSchema = z
  .object({ broadcast: BroadcastSchema })
  .meta({
    description: 'Wraps the Broadcast response under the `broadcast` key.',
    examples: [
      {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  })

export type WrappedBroadcastResponse = z.infer<typeof WrappedBroadcastResponseSchema>

export const RunWorkflowResponseSchema = z
  .object({ workflow_run_id: z.uuid().meta({ description: 'The ID of the workflow run.' }) })
  .meta({
    description: 'A response to a run workflow request.',
    examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
  })

export type RunWorkflowResponse = z.infer<typeof RunWorkflowResponseSchema>

export const ChannelEnvironmentSettingsSchema = z
  .object({
    channel_settings: z
      .any()
      .nullable()
      .meta({
        description:
          'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The unique identifier for these environment settings.' }),
    is_sandbox: z
      .boolean()
      .meta({
        description:
          'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
      }),
    is_valid: z
      .boolean()
      .meta({
        description:
          'Whether the channel configuration is valid and ready to send messages in this environment.',
      }),
    provider_settings: z
      .any()
      .nullable()
      .meta({
        description:
          'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Environment-specific settings for a channel.',
    examples: [
      {
        channel_settings: { from_address: 'hello@example.com', from_name: 'Example Inc' },
        id: '550e8400-e29b-41d4-a716-446655440001',
        is_sandbox: false,
        is_valid: true,
        provider_settings: {
          api_key: '{{ vars.sendgrid_api_key }}',
          check_delivery_status: true,
          link_tracking: true,
          open_tracking: true,
        },
      },
    ],
  })

export type ChannelEnvironmentSettings = z.infer<typeof ChannelEnvironmentSettingsSchema>

export const ChannelSchema = z
  .object({
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the channel was deleted.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the channel was created.' }),
    custom_icon_url: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: "Optional description of the channel's purpose or usage." })
      .exactOptional(),
    environment_settings: z
      .record(z.string(), ChannelEnvironmentSettingsSchema)
      .nullable()
      .meta({
        description:
          "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier for the channel.' }),
    key: z
      .string()
      .meta({
        description: 'Unique identifier for the channel within a project (immutable once created).',
      }),
    name: z.string().meta({ description: 'The human-readable name of the channel.' }),
    provider: z
      .string()
      .meta({
        description:
          'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
      }),
    type: z
      .enum(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'])
      .meta({ description: 'The type of channel, determining what kind of messages it can send.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the channel was last updated.' }),
    visible_in: z
      .array(z.enum(['workflow', 'broadcast']))
      .meta({
        description:
          'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A configured channel, which is a way to route messages to a provider.',
    examples: [
      {
        archived_at: null,
        created_at: '2021-01-01T00:00:00Z',
        custom_icon_url: null,
        id: '01234567-89ab-cdef-0123-456789abcdef',
        key: 'my-sendgrid-channel',
        name: 'My Sendgrid Channel',
        provider: 'sendgrid',
        type: 'email',
        updated_at: '2021-01-01T00:00:00Z',
        visible_in: ['workflow', 'broadcast'],
      },
    ],
  })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelGroupRuleSchema = z
  .object({
    argument: z
      .string()
      .nullable()
      .meta({
        description:
          'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
      })
      .exactOptional(),
    channel: ChannelSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the rule was created.' }),
    index: z.int().meta({ description: 'The order index of this rule within the channel group.' }),
    operator: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
        examples: ['equal_to'],
      })
      .exactOptional(),
    rule_type: z
      .enum(['if', 'unless', 'always'])
      .meta({
        description:
          'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the rule was last updated.' }),
    variable: z
      .string()
      .nullable()
      .meta({
        description:
          'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A rule that determines if a channel should be executed as part of a channel group.',
    examples: [
      {
        channel: {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          custom_icon_url: null,
          id: '01234567-89ab-cdef-0123-456789abcdef',
          key: 'my-sendgrid-channel',
          name: 'My Sendgrid Channel',
          provider: 'sendgrid',
          type: 'email',
          updated_at: '2021-01-01T00:00:00Z',
          visible_in: ['workflow', 'broadcast'],
        },
        created_at: '2021-01-01T00:00:00Z',
        index: 0,
        rule_type: 'always',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type ChannelGroupRule = z.infer<typeof ChannelGroupRuleSchema>

export const WrappedAudienceResponseSchema = z
  .object({ audience: AudienceSchema })
  .meta({
    description: 'Wraps the Audience response under the `audience` key.',
    examples: [
      {
        audience: {
          created_at: '2024-01-15T10:30:00Z',
          description: 'Customers who signed up in the last 30 days.',
          environment: 'development',
          key: 'new-customers',
          name: 'New customers',
          segments: [
            {
              conditions: [
                {
                  argument: '30_days_ago',
                  operator: 'greater_than',
                  property: 'recipient.created_at',
                },
              ],
            },
          ],
          sha: 'a1b2c3d4e5f6',
          type: 'dynamic',
          updated_at: '2024-06-20T14:45:00Z',
        },
      },
    ],
  })

export type WrappedAudienceResponse = z.infer<typeof WrappedAudienceResponseSchema>

export const ArchiveWebhookResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from archiving a webhook.',
    examples: [{ result: 'success' }],
  })

export type ArchiveWebhookResponse = z.infer<typeof ArchiveWebhookResponseSchema>

export const CommitSchema = z
  .object({
    author: z
      .object({
        email: z.string().meta({ description: 'The email address of the commit author.' }),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the commit author.' })
          .exactOptional(),
      })
      .meta({
        description: 'The author of the commit.',
        examples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
      }),
    commit_message: z
      .string()
      .meta({ description: 'The optional message about the commit.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the commit was created.' }),
    environment: z
      .string()
      .meta({ description: 'The environment of the commit.', examples: ['development'] }),
    id: z.uuid().meta({ description: 'The unique identifier for the commit.' }),
    promote_group_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
      }),
    promoted_from_commit_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
      }),
    resource: z
      .object({
        identifier: z.string().meta({ description: 'The unique identifier for the resource.' }),
        metadata: z
          .xor([TranslationCommitResourceMetadataSchema])
          .nullable()
          .meta({
            description:
              'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
          })
          .exactOptional(),
        type: z
          .enum([
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ])
          .meta({ description: 'The type of the resource object.', examples: ['workflow'] }),
      })
      .meta({
        description: 'The resource object associated with the commit.',
        examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
      }),
  })
  .meta({
    description: 'A commit is a change to a resource within an environment, made by an author.',
    examples: [
      {
        author: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_message: 'This is a commit message',
        created_at: '2021-01-01T00:00:00Z',
        environment: 'development',
        id: '123e4567-e89b-12d3-a456-426614174000',
        promote_group_id: null,
        promoted_from_commit_id: null,
        resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
      },
    ],
  })

export type Commit = z.infer<typeof CommitSchema>

export const RevertCommitResponseSchema = z
  .object({ commit: CommitSchema })
  .meta({
    description: 'The response from reverting a commit, with the new commit under `commit`.',
    examples: [
      {
        commit: {
          author: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_message: 'This is a commit message',
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          id: '123e4567-e89b-12d3-a456-426614174000',
          promote_group_id: null,
          promoted_from_commit_id: null,
          resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        },
      },
    ],
  })

export type RevertCommitResponse = z.infer<typeof RevertCommitResponseSchema>

export const PreviewPartialResponseSchema = z
  .object({
    content: z
      .string()
      .nullable()
      .meta({ description: 'The rendered partial content. Present when result is `success`.' })
      .exactOptional(),
    errors: z
      .array(
        z.object({
          field: z
            .string()
            .nullable()
            .meta({ description: 'The partial field that caused the error, if available.' })
            .exactOptional(),
          message: z.string().meta({ description: 'A human-readable description of the error.' }),
        }),
      )
      .nullable()
      .meta({
        description:
          'A list of errors encountered during rendering. Present when result is `error`.',
      })
      .exactOptional(),
    result: z.enum(['success', 'error']).meta({ description: 'The result of the preview.' }),
    type: z
      .enum(['html', 'text', 'json', 'markdown'])
      .meta({ description: 'The partial type that was rendered.' }),
  })
  .meta({
    description: 'A response to a partial preview request.',
    examples: [{ content: '<p>Hello, Jane!</p>', result: 'success', type: 'html' }],
  })

export type PreviewPartialResponse = z.infer<typeof PreviewPartialResponseSchema>

export const ItemSchemaPropertySchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the property.' })
      .exactOptional(),
    item_type: z
      .string()
      .nullable()
      .meta({ description: 'The referenced item type when the property stores an item reference.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The property key.' }),
    preview_text: z
      .string()
      .nullable()
      .meta({ description: 'The property preview text.' })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ description: 'The primitive or referenced item type for the property.' })
      .exactOptional(),
    visible: z
      .boolean()
      .meta({ description: 'Whether the property is visible in the schema management UI.' })
      .exactOptional(),
  })
  .meta({
    description: 'A property definition within an item schema.',
    examples: [
      {
        description: "The user's current billing plan.",
        item_type: null,
        key: 'plan',
        preview_text: 'Enterprise',
        type: 'string',
        visible: true,
      },
    ],
  })

export type ItemSchemaProperty = z.infer<typeof ItemSchemaPropertySchema>

export const ItemSchemaSchema = z
  .object({
    item_id: z
      .string()
      .nullable()
      .meta({ description: 'The object collection key. Only present for object schemas.' })
      .exactOptional(),
    item_type: z
      .enum(['user', 'tenant', 'object'])
      .meta({ description: 'The item type the schema applies to.' }),
    properties: z
      .array(ItemSchemaPropertySchema)
      .meta({ description: 'The managed properties for the schema.' }),
  })
  .meta({
    description: 'A managed schema configuration for users, tenants, or objects.',
    examples: [
      {
        item_id: 'accounts',
        item_type: 'object',
        properties: [
          {
            description: "The user's current billing plan.",
            item_type: null,
            key: 'plan',
            preview_text: 'Enterprise',
            type: 'string',
            visible: true,
          },
        ],
      },
    ],
  })

export type ItemSchema = z.infer<typeof ItemSchemaSchema>

export const PaginatedWarehouseSyncRunResponseSchema = z
  .object({
    entries: z.array(WarehouseSyncRunSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            ended_at: '2026-11-01T12:02:30Z',
            error: null,
            id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
            load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
            records_errored: 0,
            records_processed: 1200,
            rows_applied: 1200,
            rows_failed: 0,
            started_at: '2026-11-01T12:00:05Z',
            status: 'completed',
            submitted_at: '2026-11-01T12:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedWarehouseSyncRunResponse = z.infer<
  typeof PaginatedWarehouseSyncRunResponseSchema
>

export const BroadcastSendRequestSchema = z
  .object({
    send_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
        examples: ['2024-03-20T10:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to send or schedule a broadcast.',
    examples: [{ send_at: '2024-03-20T10:00:00Z' }],
  })

export type BroadcastSendRequest = z.infer<typeof BroadcastSendRequestSchema>

export const PaginatedWebhookResponseSchema = z
  .object({
    entries: z.array(WebhookSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Webhook. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedWebhookResponse = z.infer<typeof PaginatedWebhookResponseSchema>

export const TagSchema = z
  .object({
    color: z
      .string()
      .nullable()
      .meta({ description: 'An optional hex color for the tag (e.g. #3B82F6).' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the tag was created.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the tag.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The unique name of the tag within a project.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the tag was last updated.' }),
  })
  .meta({
    description: "A named tag in a project's resource-tag catalog.",
    examples: [
      {
        color: '#3B82F6',
        created_at: '2021-01-01T00:00:00Z',
        description: 'Billing-related workflows',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  })

export type Tag = z.infer<typeof TagSchema>

export const WarehouseSyncSettingsRequestSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the sync runs on its schedule.' })
      .exactOptional(),
    frequency_minutes: z
      .union([
        z.literal(10),
        z.literal(15),
        z.literal(60),
        z.literal(360),
        z.literal(720),
        z.literal(1440),
      ])
      .meta({ description: 'How often the sync runs, in minutes.' })
      .exactOptional(),
  })
  .meta({
    description:
      "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
    examples: [{ enabled: false, frequency_minutes: 1440 }],
  })

export type WarehouseSyncSettingsRequest = z.infer<typeof WarehouseSyncSettingsRequestSchema>

export const WrappedGuideRequestRequestSchema = z
  .object({ guide: GuideRequestSchema })
  .meta({
    description: 'Wraps the GuideRequest request under the guide key.',
    examples: [
      {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          channel_key: 'in-app-guide',
          description: 'A guide to help users get started with the application',
          name: 'Getting Started Guide',
          steps: [
            {
              name: 'Welcome to the App',
              ref: 'welcome-step',
              schema_key: 'tooltip',
              schema_semver: '1.0.0',
              schema_variant_key: 'default',
              values: { text_field: 'value' },
            },
          ],
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
        },
      },
    ],
  })

export type WrappedGuideRequestRequest = z.infer<typeof WrappedGuideRequestRequestSchema>

export const AuditLogActorSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the user.' }),
    id: z.uuid().meta({ description: 'The unique identifier for the user.' }),
    name: z.string().nullable().meta({ description: 'The name of the user.' }).exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The Knock user who performed the action.',
    examples: [
      {
        email: 'ada@example.com',
        id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
        name: 'Ada Lovelace',
      },
    ],
  })

export type AuditLogActor = z.infer<typeof AuditLogActorSchema>

export const BranchSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the branch was created.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the branch was deleted.' })
      .exactOptional(),
    last_commit_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of the most-recent commit in the branch.' })
      .exactOptional(),
    slug: z
      .string()
      .meta({ description: 'A unique slug for the branch. Cannot exceed 255 characters.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the branch was last updated.' }),
  })
  .meta({
    description: 'A branch object.',
    examples: [
      {
        created_at: '2022-10-31T19:59:03Z',
        deleted_at: null,
        last_commit_at: '2022-10-31T19:59:03Z',
        slug: 'feature-branch',
        updated_at: '2022-10-31T19:59:03Z',
      },
    ],
  })

export type Branch = z.infer<typeof BranchSchema>

export const BroadcastRequestSchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({ description: 'A list of categories that the broadcast belongs to.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
      }),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the broadcast is scheduled to be sent.' })
      .exactOptional(),
    settings: z
      .object({
        is_commercial: z
          .boolean()
          .meta({
            description: 'Whether the broadcast is commercial. Defaults to true.',
            examples: [true],
          })
          .exactOptional(),
        override_preferences: z
          .boolean()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'A map of broadcast settings.' })
      .exactOptional(),
    steps: z
      .array(
        z
          .union([
            WorkflowWebhookStepSchema,
            WorkflowInAppFeedStepSchema,
            WorkflowInAppGuideStepSchema,
            WorkflowChatStepSchema,
            WorkflowSmsStepSchema,
            WorkflowPushStepSchema,
            WorkflowEmailStepSchema,
            WorkflowBranchStepSchema,
            WorkflowDelayStepSchema,
            WorkflowRandomCohortStepSchema,
          ])
          .meta({
            description:
              'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
          }),
      )
      .meta({
        description:
          'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      }),
    tags: z
      .array(z.string())
      .meta({
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      })
      .exactOptional(),
    target_audience_key: z
      .string()
      .meta({ description: 'The key of the audience to target for this broadcast.' })
      .exactOptional(),
  })
  .meta({
    description: 'A broadcast request for upserting a broadcast.',
    examples: [
      {
        categories: ['announcement'],
        description: 'A broadcast to all users',
        name: 'My Broadcast',
        settings: { is_commercial: true, override_preferences: false },
        steps: [
          {
            channel_key: 'in-app-feed',
            name: 'Channel 1',
            ref: 'channel_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        tags: ['in-review'],
        target_audience_key: 'all-users',
      },
    ],
  })

export type BroadcastRequest = z.infer<typeof BroadcastRequestSchema>

export const WrappedBroadcastRequestRequestSchema = z
  .object({ broadcast: BroadcastRequestSchema })
  .meta({
    description: 'Wraps the BroadcastRequest request under the broadcast key.',
    examples: [
      {
        broadcast: {
          categories: ['announcement'],
          description: 'A broadcast to all users',
          name: 'My Broadcast',
          settings: { is_commercial: true, override_preferences: false },
          steps: [
            {
              channel_key: 'in-app-feed',
              name: 'Channel 1',
              ref: 'channel_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'all-users',
        },
      },
    ],
  })

export type WrappedBroadcastRequestRequest = z.infer<typeof WrappedBroadcastRequestRequestSchema>

export const SourceProviderResponseSchema = z
  .object({
    default_action_mappings: z
      .array(
        z.object({
          action_parameters: z
            .any()
            .meta({ description: 'Action-specific data paths and options.' }),
          action_type: z
            .enum([
              'workflows_trigger',
              'users_identify',
              'users_delete',
              'objects_set',
              'objects_delete',
              'objects_subscribe',
              'objects_unsubscribe',
              'tenants_set',
              'tenants_delete',
              'audiences_add_member',
              'audiences_remove_member',
            ])
            .meta({ description: 'The action performed when the mapping matches a source event.' }),
          event_type: z.string().meta({ description: 'Event type to match.' }),
        }),
      )
      .meta({
        description:
          'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
      })
      .exactOptional(),
    default_settings: z
      .object({
        enforce_verification: z
          .boolean()
          .meta({ description: 'Whether the source should enforce webhook verification.' }),
        event_type_path: z
          .string()
          .meta({ description: 'Path to find the event type from the data.' }),
        idempotency_key_path: z
          .string()
          .nullable()
          .meta({ description: 'Path to find the idempotency key from the data.' })
          .exactOptional(),
        preprocessing_script: z
          .xor([
            z.object({
              language: z.literal('javascript').meta({ description: 'Script language.' }),
              source: z.string().meta({ description: 'Verification script source code.' }),
            }),
          ])
          .nullable()
          .meta({
            description:
              'Verification script source code. Only present when `include` contains `preprocessing_script`.',
          })
          .exactOptional(),
        timestamp_path: z
          .string()
          .nullable()
          .meta({ description: 'Path to find the timestamp from the data.' })
          .exactOptional(),
      })
      .meta({ description: 'Default source settings for this provider.' }),
    example_payloads: z
      .xor([
        z
          .record(
            z.string(),
            z.array(
              z.object({
                body: z
                  .any()
                  .nullable()
                  .meta({ description: 'Example payload body.' })
                  .exactOptional(),
                headers: z
                  .any()
                  .nullable()
                  .meta({ description: 'Example payload headers.' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Example payloads keyed by event type.' }),
      ])
      .nullable()
      .meta({
        description:
          'Example payloads keyed by event type. Only present when `include` contains `example_payloads`.',
      })
      .exactOptional(),
    key: z.string().meta({ description: 'Provider key.' }),
    provider: z
      .object({
        branding: z
          .xor([
            z.object({
              colors: z
                .xor([
                  z.object({
                    primary: z.string().meta({ description: 'Primary brand color.' }),
                    secondary: z.string().meta({ description: 'Secondary brand color.' }),
                  }),
                ])
                .nullable()
                .exactOptional(),
              icon_image: z.string().meta({ description: 'Provider icon image URL or path.' }),
              wordmark_images: z.object({
                dark: z
                  .string()
                  .meta({ description: 'Wordmark image URL or path for dark backgrounds.' }),
                light: z
                  .string()
                  .meta({ description: 'Wordmark image URL or path for light backgrounds.' }),
              }),
            }),
          ])
          .nullable()
          .meta({
            description:
              'Provider branding assets. Only present when `include` contains `branding`.',
          })
          .exactOptional(),
        categories: z
          .array(
            z.enum([
              'Billing',
              'Infrastructure',
              'Analytics',
              'CRM',
              'Ecommerce',
              'Communications',
              'Identity',
            ]),
          )
          .meta({ description: 'Provider categories for filtering and grouping.' }),
        description: z.string().meta({ description: 'Provider display description.' }),
        knock_tutorial_url: z
          .string()
          .nullable()
          .meta({ description: 'Knock tutorial URL for setting up the provider.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Provider display name.' }),
        webhook_config_deep_link: z
          .string()
          .nullable()
          .meta({ description: 'Provider webhook configuration URL.' })
          .exactOptional(),
        webhook_docs_url: z.string().meta({ description: 'Provider webhook documentation URL.' }),
        website_url: z.string().nullable().meta({ description: 'Provider website URL.' }),
      })
      .meta({ description: 'Provider display metadata.' }),
    static_fields: z
      .any()
      .meta({
        description:
          'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Provider version.' }),
  })
  .meta({
    description: 'A source provider available for creating sources.',
    examples: [
      {
        default_settings: {
          enforce_verification: false,
          event_type_path: 'body.event',
          idempotency_key_path: 'body.messageId',
          timestamp_path: 'body.timestamp',
        },
        key: 'segment',
        provider: {
          categories: ['Analytics'],
          description: 'Receive customer events from Segment.',
          name: 'Segment',
          webhook_docs_url: 'https://segment.com/docs/connections/destinations/catalog/webhooks',
          website_url: 'https://segment.com',
        },
        version: '1.0.0',
      },
    ],
  })

export type SourceProviderResponse = z.infer<typeof SourceProviderResponseSchema>

export const RequestTemplateHeadersArraySchema = z
  .array(
    z.object({
      key: z.string().meta({ description: 'The key of the header.', examples: ['X-API-Key'] }),
      value: z.string().meta({ description: 'The value of the header.', examples: ['1234567890'] }),
    }),
  )
  .meta({
    description:
      'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
    examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
  })

export type RequestTemplateHeadersArray = z.infer<typeof RequestTemplateHeadersArraySchema>

export const PaginatedTranslationResponseSchema = z
  .object({
    entries: z.array(TranslationSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of Translation. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedTranslationResponse = z.infer<typeof PaginatedTranslationResponseSchema>

export const PaginatedBranchResponseSchema = z
  .object({
    entries: z.array(BranchSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Branch. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            created_at: '2022-10-31T19:59:03Z',
            deleted_at: null,
            last_commit_at: '2022-10-31T19:59:03Z',
            slug: 'feature-branch',
            updated_at: '2022-10-31T19:59:03Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedBranchResponse = z.infer<typeof PaginatedBranchResponseSchema>

export const SourceRehearseRequestSchema = z
  .object({
    payload: z
      .any()
      .meta({
        description:
          "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
      }),
  })
  .meta({
    description: 'Request body for rehearsing a source event.',
    examples: [
      {
        payload: {
          body: { event: 'order.created', order_id: 'ord_123' },
          headers: { 'content-type': 'application/json' },
        },
      },
    ],
  })

export type SourceRehearseRequest = z.infer<typeof SourceRehearseRequestSchema>

export const PreferenceCenterRequestSchema = z
  .object({
    config: z.object({}).meta({ description: 'The preference center configuration document.' }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether the preference center is enabled for recipients.' })
      .exactOptional(),
  })
  .meta({
    description: 'A preference center configuration payload.',
    examples: [
      {
        config: {
          body: 'Select which communications you’d like to receive from us.',
          rows: [
            {
              description: 'Receive promotional and non-essential notifications.',
              name: 'Commercial messages',
              type: 'commercial_subscribed',
            },
          ],
          show_account_name: true,
          title: 'Manage preferences',
        },
        enabled: true,
      },
    ],
  })

export type PreferenceCenterRequest = z.infer<typeof PreferenceCenterRequestSchema>

export const SourceRequestSchema = z
  .object({
    custom_image_url: z
      .string()
      .nullable()
      .meta({ description: 'An optional URL for a custom image representing the source.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the source.' })
      .exactOptional(),
    environment_settings: z
      .record(
        z.string(),
        z
          .object({
            mappings: z
              .array(
                z
                  .object({
                    action_parameters: z
                      .any()
                      .nullable()
                      .meta({ description: 'The action-specific parameters for the mapping.' })
                      .exactOptional(),
                    action_type: z
                      .enum([
                        'workflows_trigger',
                        'users_identify',
                        'users_delete',
                        'objects_set',
                        'objects_delete',
                        'objects_subscribe',
                        'objects_unsubscribe',
                        'tenants_set',
                        'tenants_delete',
                        'audiences_add_member',
                        'audiences_remove_member',
                      ])
                      .meta({
                        description:
                          'The action that is performed when this mapping matches a source event.',
                      }),
                    active: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
                      })
                      .exactOptional(),
                    event_type: z
                      .string()
                      .meta({ description: 'The decoded event type that triggers the action.' }),
                    is_deleted: z
                      .boolean()
                      .meta({
                        description:
                          'Whether to delete the mapping. Workflow trigger mappings must be marked deleted before they can be removed.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'An action mapping to configure for a source event.' }),
              )
              .meta({
                description:
                  'Event action mappings to configure for this source in the environment.',
              })
              .exactOptional(),
            settings: z
              .looseObject({
                enforce_verification: z.boolean().exactOptional(),
                event_type_path: z.string().nullable().exactOptional(),
                idempotency_key_path: z.string().nullable().exactOptional(),
                preprocess_script: z
                  .xor([SourcePreprocessScriptSchema])
                  .nullable()
                  .meta({
                    description: 'The preprocess script to configure for this source environment.',
                  })
                  .exactOptional(),
                timestamp_path: z.string().nullable().exactOptional(),
              })
              .meta({ description: 'Writable source settings for this environment.' })
              .exactOptional(),
          })
          .meta({ description: 'Environment-specific source settings to configure.' }),
      )
      .meta({ description: 'Per-environment settings keyed by environment slug.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The human-readable name of the source.' }),
    preconfigured_provider: z
      .string()
      .meta({
        description:
          'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A source request for setting a source and its environment-specific configuration.',
    examples: [
      {
        custom_image_url: null,
        description: 'Receives events over HTTP.',
        environment_settings: {
          development: {
            mappings: [],
            settings: {
              enforce_verification: false,
              event_type_path: 'body.event',
              idempotency_key_path: 'body.messageId',
              preprocess_script: { language: 'javascript', source: 'return event;' },
              timestamp_path: 'body.timestamp',
            },
          },
        },
        name: 'Universal HTTP Source',
      },
    ],
  })

export type SourceRequest = z.infer<typeof SourceRequestSchema>

export const WrappedSourceRequestRequestSchema = z
  .object({ source: SourceRequestSchema })
  .meta({
    description: 'Wraps the SourceRequest request under the source key.',
    examples: [
      {
        source: {
          custom_image_url: null,
          description: 'Receives events over HTTP.',
          environment_settings: {
            development: {
              mappings: [],
              settings: {
                enforce_verification: false,
                event_type_path: 'body.event',
                idempotency_key_path: 'body.messageId',
                preprocess_script: { language: 'javascript', source: 'return event;' },
                timestamp_path: 'body.timestamp',
              },
            },
          },
          name: 'Universal HTTP Source',
        },
      },
    ],
  })

export type WrappedSourceRequestRequest = z.infer<typeof WrappedSourceRequestRequestSchema>

export const WrappedAudienceRequestRequestSchema = z
  .object({ audience: AudienceRequestSchema })
  .meta({
    description: 'Wraps the AudienceRequest request under the audience key.',
    examples: [
      {
        audience: {
          description: 'Users on the premium plan',
          name: 'Premium users',
          segments: [
            {
              conditions: [
                { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
              ],
            },
          ],
          type: 'dynamic',
        },
      },
    ],
  })

export type WrappedAudienceRequestRequest = z.infer<typeof WrappedAudienceRequestRequestSchema>

export const BroadcastRunResponseSchema = z
  .strictObject({
    broadcast_run_id: z.uuid().meta({ description: 'The ID of the broadcast run.' }),
    request_id: z.string().meta({ description: 'The ID of the run request.' }),
  })
  .meta({
    description: 'A response to a broadcast run request.',
    examples: [{ broadcast_run_id: '123e4567-e89b-12d3-a456-426614174000', request_id: 'req_123' }],
  })

export type BroadcastRunResponse = z.infer<typeof BroadcastRunResponseSchema>

export const GuideActivationParamsSchema = z
  .xor([
    z
      .object({
        status: z
          .boolean()
          .meta({ description: 'Whether to activate or deactivate the guide.', examples: [true] }),
      })
      .meta({
        description: 'A request to activate or deactivate a guide.',
        examples: [{ status: true }],
      }),
    z
      .object({
        from: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
            examples: ['2024-03-20T10:00:00Z'],
          })
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
            examples: ['2024-03-21T10:00:00Z'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A request to schedule the activation of a guide. At least one of from or until must be provided.',
        examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
      }),
  ])
  .meta({
    description: 'A request to activate or schedule the activation of a guide.',
    examples: [{ active: true }],
  })

export type GuideActivationParams = z.infer<typeof GuideActivationParamsSchema>

export const PromoteGroupSchema = z
  .object({
    actor: z
      .object({ email: z.string().exactOptional(), name: z.string().nullable().exactOptional() })
      .nullable()
      .meta({ description: 'The user who performed the promote.' })
      .exactOptional(),
    commit_count: z
      .int()
      .meta({ description: 'The number of commits copied into the destination environment.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the promote happened.' }),
    id: z.uuid().meta({ description: 'The unique identifier for the promote group.' }),
    source: z
      .string()
      .meta({
        description: 'The slug of the environment or branch the commits were promoted from.',
      }),
    source_type: z
      .enum(['environment', 'branch'])
      .meta({ description: 'Whether the source is an environment or a branch.' }),
    to_environment: z
      .string()
      .meta({ description: 'The slug of the environment the commits were promoted to.' }),
  })
  .meta({
    description:
      "A summary of a promote. Every commit copied into the destination environment by the same promote shares the group's ID, which you can use to list them with the `promote_group_id` filter on the list commits endpoint.",
    examples: [
      {
        actor: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_count: 3,
        created_at: '2021-01-01T00:00:00Z',
        id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
        source: 'development',
        source_type: 'environment',
        to_environment: 'production',
      },
    ],
  })

export type PromoteGroup = z.infer<typeof PromoteGroupSchema>

export const PreviewPartialRequestSchema = z
  .object({
    data: z
      .any()
      .meta({
        description:
          'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
      })
      .exactOptional(),
    layout: z
      .object({
        key: z
          .string()
          .nullable()
          .meta({ description: 'The key of an existing email layout to use.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
      })
      .exactOptional(),
    partial: PartialRequestSchema,
  })
  .meta({
    description:
      'A request to preview a partial, without requiring a partial to be persisted within Knock.',
    examples: [
      {
        data: { name: 'Jane' },
        partial: { content: '<p>Hello, {{ name }}!</p>', name: 'My Partial', type: 'html' },
      },
    ],
  })

export type PreviewPartialRequest = z.infer<typeof PreviewPartialRequestSchema>

export const WorkflowRequestSchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      })
      .exactOptional(),
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    exit_criteria: ExitCriteriaSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A name for the workflow. Must be at maximum 255 characters in length.',
      }),
    settings: z
      .object({
        is_commercial: z
          .boolean()
          .meta({
            description: 'Whether the workflow is commercial. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
        override_preferences: z
          .boolean()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'A map of workflow settings.' })
      .exactOptional(),
    steps: z
      .array(WorkflowStepSchema)
      .meta({ description: 'A list of workflow step objects in the workflow.' }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      })
      .exactOptional(),
    trigger_data_json_schema: z
      .any()
      .meta({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      })
      .exactOptional(),
    trigger_events: z
      .array(WorkflowTriggerEventsSchema)
      .meta({
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      })
      .exactOptional(),
    trigger_frequency: z
      .enum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'])
      .meta({
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        examples: ['every_trigger'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A workflow request for upserting a workflow.',
    examples: [
      {
        name: 'My Workflow',
        steps: [
          {
            channel_key: 'in-app-feed',
            name: 'Channel 1',
            ref: 'channel_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
      },
    ],
  })

export type WorkflowRequest = z.infer<typeof WorkflowRequestSchema>

export const WrappedWorkflowRequestRequestSchema = z
  .object({ workflow: WorkflowRequestSchema })
  .meta({
    description: 'Wraps the WorkflowRequest request under the workflow key.',
    examples: [
      {
        workflow: {
          name: 'My Workflow',
          steps: [
            {
              channel_key: 'in-app-feed',
              name: 'Channel 1',
              ref: 'channel_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
        },
      },
    ],
  })

export type WrappedWorkflowRequestRequest = z.infer<typeof WrappedWorkflowRequestRequestSchema>

export const ArchiveReusableRequestResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from archiving a reusable request.',
    examples: [{ result: 'success' }],
  })

export type ArchiveReusableRequestResponse = z.infer<typeof ArchiveReusableRequestResponseSchema>

export const TagRequestSchema = z
  .object({
    color: z
      .string()
      .nullable()
      .meta({ description: 'An optional hex color for the tag (e.g. #3B82F6).' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the tag.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
    examples: [{ color: '#3B82F6', description: 'Billing-related workflows' }],
  })

export type TagRequest = z.infer<typeof TagRequestSchema>

export const SourceLogActionSchema = z
  .object({
    action_parameters: z
      .any()
      .nullable()
      .meta({ description: 'The configured mapping parameters used to derive the action payload.' })
      .exactOptional(),
    action_payload: z
      .any()
      .nullable()
      .meta({
        description: 'The parsed values generated from the mapping parameters for this action.',
      })
      .exactOptional(),
    action_result: z
      .any()
      .nullable()
      .meta({ description: 'The result returned by the action.' })
      .exactOptional(),
    action_status: z
      .string()
      .nullable()
      .meta({ description: 'The status of the action.' })
      .exactOptional(),
    action_type: z
      .string()
      .meta({ description: 'The type of action that was executed.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The action log ID.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the action log was created.' })
      .exactOptional(),
  })
  .meta({
    description: 'An action executed after receiving a source event.',
    examples: [
      {
        action_parameters: {
          actor: 'body.actor_id',
          cancellation_key: 'headers.message_id',
          data: 'body.data',
          key: 'alerts',
          recipients: 'body.data.email',
          tenant: null,
        },
        action_payload: {
          actor: 'Sam',
          cancellation_key: '1234567890',
          data: '{"name": "Sam"}',
          key: 'alerts',
          recipients: [{ collection: '$users', id: 'sam' }],
          tenant: null,
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
        action_result: { id: 'e8b3383f-78a0-5ddc-9c48-f93d115f06cd' },
        action_status: 'success',
        action_type: 'workflows_trigger',
        id: 'action_log_123',
        inserted_at: '2024-01-15T12:00:01Z',
      },
    ],
  })

export type SourceLogAction = z.infer<typeof SourceLogActionSchema>

export const SourceLogSchema = z
  .object({
    actions: z
      .array(SourceLogActionSchema)
      .meta({
        description:
          'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
      })
      .exactOptional(),
    event: z.string().meta({ description: 'The decoded source event name.' }),
    id: z.string().meta({ description: 'The source log ID.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the source log was created.' })
      .exactOptional(),
    preprocess_output: z
      .any()
      .nullable()
      .meta({ description: 'The output returned by the preprocess script.' })
      .exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({
        description:
          'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
      })
      .exactOptional(),
    verification_status: z
      .string()
      .nullable()
      .meta({ description: 'The verification status for the received event.' })
      .exactOptional(),
  })
  .meta({
    description: 'A log entry for an event received by a source.',
    examples: [
      {
        data: { invoice_id: 'inv_123' },
        event: 'invoice.created',
        id: 'log_123',
        inserted_at: '2024-01-15T12:00:00Z',
        preprocess_output: null,
        source: null,
        verification_status: 'enforced:verified',
      },
    ],
  })

export type SourceLog = z.infer<typeof SourceLogSchema>

export const WrappedWarehouseSyncResponseSchema = z
  .object({ warehouse_sync: WarehouseSyncSchema })
  .meta({
    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
    ],
  })

export type WrappedWarehouseSyncResponse = z.infer<typeof WrappedWarehouseSyncResponseSchema>

export const ArchiveAssetResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({ description: 'The response from archiving an asset.', examples: [{ result: 'success' }] })

export type ArchiveAssetResponse = z.infer<typeof ArchiveAssetResponseSchema>

export const HeadlessAccountClaimRequestSchema = z
  .object({
    email: z
      .email()
      .meta({
        description:
          'The email of the person who will own the account. Only they can finish the claim.',
      }),
  })
  .meta({
    description: 'The person an agent wants to hand a headless account to.',
    examples: [{ email: 'founder@example.com' }],
  })

export type HeadlessAccountClaimRequest = z.infer<typeof HeadlessAccountClaimRequestSchema>

export const AssetCreateRequestSchema = z
  .object({
    filename: z.string().meta({ description: 'The display name for this asset.' }),
    key: z
      .string()
      .meta({
        description: 'The storage key from the upload request. The file must already be uploaded.',
      }),
  })
  .meta({
    description: 'Records a library asset for a key returned by an upload request.',
    examples: [
      { filename: 'logo.png', key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png' },
    ],
  })

export type AssetCreateRequest = z.infer<typeof AssetCreateRequestSchema>

export const RequestTemplateQueryParamsArraySchema = z
  .array(
    z.object({
      key: z.string().meta({ description: 'The key of the query param.', examples: ['key'] }),
      value: z.string().meta({ description: 'The value of the query param.', examples: ['value'] }),
    }),
  )
  .meta({
    description:
      'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
    examples: [[{ key: 'key', value: 'value' }]],
  })

export type RequestTemplateQueryParamsArray = z.infer<typeof RequestTemplateQueryParamsArraySchema>

export const SourceStatusResponseSchema = z
  .object({
    events_count: z
      .int()
      .meta({ description: 'The number of source events received in the last 30 days.' }),
    last_event_received: z
      .string()
      .nullable()
      .meta({ description: 'The timestamp of the most recently received source event.' }),
    mappings_count: z
      .int()
      .meta({
        description: 'The total number of event action mappings for the source environment.',
      }),
    mappings_requiring_commit: z
      .array(
        z.object({
          action_type: z
            .literal('workflows_trigger')
            .meta({
              description: 'The action that is performed when this mapping matches a source event.',
            }),
          active: z
            .boolean()
            .meta({
              description:
                'Whether the mapping is active. Inactive mappings are skipped during execution.',
            }),
          event_type: z
            .string()
            .meta({ description: 'The decoded event type that triggers the action.' }),
          is_deleted: z.boolean().meta({ description: 'Whether the mapping is pending deletion.' }),
          resource_key: z
            .string()
            .meta({ description: 'The key of the workflow resource referenced by the mapping.' }),
          status: z
            .enum(['deleted', 'updated'])
            .meta({ description: 'Whether the mapping is pending deletion or update.' }),
        }),
      )
      .meta({
        description:
          'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
      }),
  })
  .meta({
    description: 'Status information for a source in an environment.',
    examples: [
      {
        events_count: 42,
        last_event_received: '2026-05-11T16:00:00Z',
        mappings_count: 2,
        mappings_requiring_commit: [
          {
            action_type: 'workflows_trigger',
            active: true,
            event_type: 'invoice.created',
            is_deleted: false,
            resource_key: 'invoice-created',
            status: 'updated',
          },
        ],
      },
    ],
  })

export type SourceStatusResponse = z.infer<typeof SourceStatusResponseSchema>

export const WrappedFeedbackResponseSchema = z
  .object({ feedback: FeedbackSchema })
  .meta({
    description: 'Wraps the Feedback response under the `feedback` key.',
    examples: [
      {
        feedback: {
          created_at: '2021-01-01T00:00:00Z',
          id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
        },
      },
    ],
  })

export type WrappedFeedbackResponse = z.infer<typeof WrappedFeedbackResponseSchema>

export const PreferenceCategorySchema = z
  .object({
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the preference category was archived.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the preference category was created.' }),
    name: z
      .string()
      .meta({ description: 'The unique name of the preference category within a project.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the preference category was last updated.' }),
  })
  .meta({
    description: "A named preference category in a project's catalog.",
    examples: [
      { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
    ],
  })

export type PreferenceCategory = z.infer<typeof PreferenceCategorySchema>

export const CommitAuthorSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the commit author.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the commit author.' })
      .exactOptional(),
  })
  .meta({
    description: 'The author of the commit.',
    examples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
  })

export type CommitAuthor = z.infer<typeof CommitAuthorSchema>

export const WrappedWebhookResponseSchema = z
  .object({ webhook: WebhookSchema })
  .meta({
    description: 'Wraps the Webhook response under the `webhook` key.',
    examples: [
      {
        webhook: {
          active: true,
          created_at: '2021-01-01T00:00:00Z',
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          id: '01234567-89ab-cdef-0123-456789abcdef',
          updated_at: '2021-01-01T00:00:00Z',
          url: 'https://example.com/webhooks',
        },
      },
    ],
  })

export type WrappedWebhookResponse = z.infer<typeof WrappedWebhookResponseSchema>

export const RunWorkflowRequestSchema = z
  .object({
    actor: z
      .union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema, z.any().nullable()])
      .meta({ description: 'The actor to reference in the the workflow run.' })
      .exactOptional(),
    cancellation_key: z
      .string()
      .nullable()
      .meta({ description: 'A key to cancel the workflow run.' })
      .exactOptional(),
    data: z
      .any()
      .meta({
        description:
          "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      })
      .exactOptional(),
    recipients: z
      .array(z.union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]))
      .meta({
        description:
          'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
      }),
    step_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
      })
      .exactOptional(),
    tenant: z
      .string()
      .meta({
        description: 'The tenant to associate the workflow run with. Must not contain whitespace.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to run (test) a workflow.',
    examples: [
      {
        data: { park_id: 1 },
        recipients: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
      },
    ],
  })

export type RunWorkflowRequest = z.infer<typeof RunWorkflowRequestSchema>

export const ListGoalAttachmentsResponseSchema = z
  .object({
    attachments: z
      .array(GoalResourceAttachmentSchema)
      .meta({ description: "The goal's attachments in the environment." }),
  })
  .meta({
    description: "The goal's attachments in the environment.",
    examples: [
      {
        attachments: [
          {
            attribution_window_days: 7,
            goal_key: 'trial-conversion',
            resource_key: 'trial-onboarding',
            resource_type: 'workflow',
          },
        ],
      },
    ],
  })

export type ListGoalAttachmentsResponse = z.infer<typeof ListGoalAttachmentsResponseSchema>

export const ReusableRequestRequestSchema = z
  .object({
    conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .nullable()
      .meta({ description: 'Conditions that must be met before the request runs.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An internal note about the reusable request.' })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A name for the reusable request.' })
      .exactOptional(),
    settings: ReusableRequestSettingsSchema,
    type: z
      .literal('http_fetch')
      .meta({
        description: 'The reusable request type. Only http_fetch is supported.',
        examples: ['http_fetch'],
      }),
  })
  .meta({
    description:
      'A reusable request object with attributes to update or create a reusable request.',
    examples: [
      {
        description: 'Loads a user from the API.',
        name: 'Fetch user',
        settings: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          response_path: null,
          signing_key: null,
          url: 'https://example.com',
        },
        type: 'http_fetch',
      },
    ],
  })

export type ReusableRequestRequest = z.infer<typeof ReusableRequestRequestSchema>

export const MessageTypeSchema = z
  .object({
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the message type was deleted.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the message type was created.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the message type was deleted.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z.string().meta({ description: 'The environment of the message type.' }),
    icon_name: z
      .string()
      .meta({ description: 'The icon name of the message type.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the message type. Must be at maximum 255 characters in length.',
      }),
    owner: z.enum(['system', 'user']).meta({ description: 'The owner of the message type.' }),
    preview: z
      .string()
      .meta({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: z
      .string()
      .meta({ description: 'The semantic version of the message type.', examples: ['1.0.0'] }),
    sha: z.string().meta({ description: 'The SHA hash of the message type.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the message type was last updated.' }),
    valid: z.boolean().meta({ description: 'Whether the message type is valid.' }),
    variants: z
      .array(MessageTypeVariantSchema)
      .meta({ description: 'The variants of the message type.' }),
  })
  .meta({
    description:
      'A message type is a schema for a message that maps to a UI component or element within your application.',
    examples: [
      {
        archived_at: null,
        created_at: '2021-01-01T00:00:00Z',
        deleted_at: null,
        description: 'Email message type',
        environment: 'development',
        icon_name: 'email',
        key: 'email',
        name: 'Email',
        owner: 'user',
        preview: '<div>Hello, world!</div>',
        semver: '1.0.0',
        sha: '1234567890',
        updated_at: '2021-01-01T00:00:00Z',
        valid: true,
        variants: [
          {
            fields: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            key: 'default',
            name: 'Default',
          },
        ],
      },
    ],
  })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const FeedbackRequestSchema = z
  .object({
    context: z
      .looseObject({
        actual: z
          .string()
          .nullable()
          .meta({ description: 'What happened, including any error text.' })
          .exactOptional(),
        expected: z
          .string()
          .nullable()
          .meta({ description: 'What you expected to happen.' })
          .exactOptional(),
        impact: z
          .string()
          .nullable()
          .meta({ description: 'The time spent, retries, or workarounds used.' })
          .exactOptional(),
        model: z
          .string()
          .nullable()
          .meta({ description: 'The name of the model used for the task.' })
          .exactOptional(),
        product: z
          .string()
          .nullable()
          .meta({ description: 'The Knock product involved, such as workflows or guides.' })
          .exactOptional(),
        task: z
          .string()
          .nullable()
          .meta({ description: 'What you were trying to do.' })
          .exactOptional(),
        tool: z
          .string()
          .nullable()
          .meta({ description: 'The tool, command, or endpoint affected.' })
          .exactOptional(),
        type: z
          .string()
          .nullable()
          .meta({ description: 'A category such as bug, friction, or feature.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(10000)
      .meta({ description: 'Your feedback. Must contain non-whitespace text.' }),
  })
  .meta({
    description:
      'Feedback about Knock. Do not include credentials, secrets, personally identifiable information, or full conversations.',
    examples: [
      {
        context: {
          expected: 'An error that identifies the missing variable.',
          model: 'claude-opus-5-5',
          tool: 'upsertWorkflow',
          type: 'friction',
        },
        message: 'Please name the missing variable in workflow validation errors.',
      },
    ],
  })

export type FeedbackRequest = z.infer<typeof FeedbackRequestSchema>

export const BillingCreditBlockSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description: 'The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.',
      }),
    effective_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the block becomes effective.' }),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the block expires.' }),
    id: z.string().meta({ description: 'The Orb credit block id.' }),
    name: z.string().meta({ description: 'The display name for the credit currency.' }),
    quantity: z.number().meta({ description: "The block's original allocation." }),
    remaining: z.number().meta({ description: "The block's remaining balance." }),
    status: z
      .enum(['active', 'depleted', 'scheduled'])
      .meta({
        description:
          'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
      }),
  })
  .meta({
    description: 'An unexpired Orb credit block, including scheduled and depleted allotments.',
    examples: [
      {
        currency: 'mnr_credits',
        effective_at: '2026-01-01T00:00:00.000000Z',
        expires_at: '2027-01-01T00:00:00.000000Z',
        id: 'crb_year1',
        name: 'Monthly notified recipients',
        quantity: 10800000,
        remaining: 6760000,
        status: 'active',
      },
    ],
  })

export type BillingCreditBlock = z.infer<typeof BillingCreditBlockSchema>

export const BillingUsageRecordSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'The billed dollar amount for this metric after credits and adjustments.',
      }),
    credits_applied: z
      .int()
      .meta({
        description: 'Prepaid credits applied to this metric during the current service period.',
      }),
    metric_id: z.string().meta({ description: 'The Orb billable metric id.' }),
    name: z.string().meta({ description: 'The Orb billable metric name.' }),
    pricing_currency: z
      .string()
      .nullable()
      .meta({
        description:
          'The Orb price currency for this line item, used to correlate usage with credit blocks.',
      }),
    quantity: z
      .int()
      .meta({
        description:
          'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
      }),
    quantity_type: z
      .enum(['usage', 'credits'])
      .meta({
        description:
          'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
      }),
  })
  .meta({
    description: 'Usage for a single Orb billable metric on the current draft invoice.',
    examples: [
      {
        amount: '90.00',
        credits_applied: 0,
        metric_id: '5LrfGRz9En96R9Hg',
        name: 'Messages Sent',
        pricing_currency: 'USD',
        quantity: 12500,
        quantity_type: 'usage',
      },
    ],
  })

export type BillingUsageRecord = z.infer<typeof BillingUsageRecordSchema>

export const BillingSummarySchema = z
  .object({
    amount_due: z
      .string()
      .meta({ description: 'The amount due on the draft invoice, as a decimal string.' }),
    credits: z
      .array(BillingCreditBlockSchema)
      .meta({
        description:
          'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
      }),
    currency: z
      .string()
      .nullable()
      .meta({ description: 'The invoice currency code, such as USD.' }),
    invoice_id: z
      .string()
      .nullable()
      .meta({ description: 'The Orb draft invoice id, if present.' }),
    period_end: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The end of the current usage period, hoisted from the first usage line item.',
      }),
    period_start: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start of the current usage period, hoisted from the first usage line item.',
      }),
    plan: z
      .object({
        display_name: z.string().meta({ description: 'The human-readable plan name.' }),
        id: z.string().meta({ description: 'The unique identifier of the plan.' }),
        type: z
          .enum(['free', 'starter', 'growth', 'enterprise'])
          .meta({ description: 'The plan type.' }),
      })
      .meta({ description: 'The Knock plan currently assigned to the account.' }),
    target_date: z.iso
      .date()
      .meta({ description: 'The date the draft invoice is scheduled to be issued.' }),
    usage: z
      .array(BillingUsageRecordSchema)
      .meta({ description: 'Per-metric usage line items from the draft invoice.' }),
  })
  .meta({
    description:
      'A snapshot of the current draft Orb invoice for the account, including plan, per-metric usage, and remaining credit blocks.',
    examples: [
      {
        amount_due: '110.00',
        credits: [
          {
            currency: 'mnr_credits',
            effective_at: '2026-01-01T00:00:00.000000Z',
            expires_at: '2027-01-01T00:00:00.000000Z',
            id: 'crb_year1',
            name: 'Monthly notified recipients',
            quantity: 10800000,
            remaining: 6760000,
            status: 'active',
          },
        ],
        currency: 'USD',
        invoice_id: 'UR2cRSkE42n3XWfz',
        period_end: '2026-09-18T23:59:59.000000Z',
        period_start: '2026-08-19T00:00:00.000000Z',
        plan: { display_name: 'Starter', id: 'starter-june-2023', type: 'starter' },
        target_date: '2026-09-19',
        usage: [
          {
            amount: '90.00',
            credits_applied: 0,
            metric_id: '5LrfGRz9En96R9Hg',
            name: 'Messages Sent',
            pricing_currency: 'USD',
            quantity: 12500,
            quantity_type: 'usage',
          },
          {
            amount: '0.00',
            credits_applied: 0,
            metric_id: 'C4vGey39VY99wxky',
            name: 'Monthly notified recipients - guides',
            pricing_currency: 'USD',
            quantity: 320,
            quantity_type: 'usage',
          },
          {
            amount: '20.00',
            credits_applied: 0,
            metric_id: 'LPQ3cxs8xN6XPigy',
            name: 'Workflow Runs',
            pricing_currency: 'USD',
            quantity: 48,
            quantity_type: 'usage',
          },
        ],
      },
    ],
  })

export type BillingSummary = z.infer<typeof BillingSummarySchema>

export const PreviewTemplateResponseSchema = z
  .object({
    content_type: z
      .enum(['email', 'in_app_feed', 'push', 'chat', 'sms'])
      .meta({ description: 'The content type of the preview.' }),
    errors: z
      .array(
        z
          .object({
            field: z
              .string()
              .nullable()
              .meta({ description: 'The template field that caused the error, if available.' })
              .exactOptional(),
            line: z
              .int()
              .nullable()
              .meta({ description: 'The line number where the error occurred, if available.' })
              .exactOptional(),
            message: z.string().meta({ description: 'A human-readable description of the error.' }),
          })
          .meta({
            description: 'A rendering error with optional location information.',
            examples: [
              {
                field: 'html_content',
                line: 1,
                message: 'Reason: expected end of string, line: 1',
              },
            ],
          }),
      )
      .nullable()
      .meta({
        description:
          'A list of errors encountered during rendering. Present when result is "error".',
      })
      .exactOptional(),
    result: z.enum(['success', 'error']).meta({ description: 'The result of the preview.' }),
    template: z
      .union([
        EmailTemplateSchema,
        InAppFeedTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        SmsTemplateSchema,
      ])
      .meta({ description: 'The rendered template, ready to be previewed.' })
      .exactOptional(),
  })
  .meta({
    description: 'A response to a template preview request.',
    examples: [
      {
        content_type: 'email',
        result: 'success',
        template: {
          html_body: '<p>Welcome to Acme!</p>',
          subject: 'Hello John',
          text_body: 'Welcome to Acme!',
        },
      },
    ],
  })

export type PreviewTemplateResponse = z.infer<typeof PreviewTemplateResponseSchema>

export const SourceLogsResponseSchema = z
  .object({
    entries: z
      .array(SourceLogSchema)
      .meta({ description: 'The source logs for the requested source and environment.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of source logs. Include `actions` in the `include` query parameter to return action details for each log.',
    examples: [
      {
        entries: [
          {
            data: { invoice_id: 'inv_123' },
            event: 'invoice.created',
            id: 'log_123',
            inserted_at: '2024-01-15T12:00:00Z',
            preprocess_output: null,
            source: null,
            verification_status: 'enforced:verified',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type SourceLogsResponse = z.infer<typeof SourceLogsResponseSchema>

export const SourceRehearseResponseSchema = z
  .object({
    action_logs_count: z
      .int()
      .meta({ description: 'The total number of action logs produced by the rehearsal.' }),
    errors: z
      .array(z.object({ field: z.string(), message: z.string() }))
      .nullable()
      .meta({ description: 'Errors returned while rehearsing the source event.' })
      .exactOptional(),
    failed_action_logs_count: z
      .int()
      .meta({ description: 'The number of failed action logs produced by the rehearsal.' }),
    log_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the source event log created by the rehearsal.' }),
    status: z
      .enum(['ok', 'error'])
      .meta({ description: 'Whether the rehearsal completed without action errors.' }),
    successful_action_logs_count: z
      .int()
      .meta({ description: 'The number of successful action logs produced by the rehearsal.' }),
  })
  .meta({
    description: 'The result of a simulated source event rehearsal.',
    examples: [
      {
        action_logs_count: 1,
        errors: null,
        failed_action_logs_count: 0,
        log_id: 'log_123',
        status: 'ok',
        successful_action_logs_count: 1,
      },
    ],
  })

export type SourceRehearseResponse = z.infer<typeof SourceRehearseResponseSchema>

export const GuideBooleanActivationParamsSchema = z
  .object({
    status: z
      .boolean()
      .meta({ description: 'Whether to activate or deactivate the guide.', examples: [true] }),
  })
  .meta({
    description: 'A request to activate or deactivate a guide.',
    examples: [{ status: true }],
  })

export type GuideBooleanActivationParams = z.infer<typeof GuideBooleanActivationParamsSchema>

export const ChannelGroupSchema = z
  .object({
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the channel group was archived (soft deleted).' })
      .exactOptional(),
    channel_rules: z
      .array(ChannelGroupRuleSchema)
      .meta({ description: 'Rules for determining which channels should be used.' }),
    channel_type: z
      .enum(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'])
      .meta({ description: 'The type of channels contained in this group.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the channel group was created.' }),
    key: z
      .string()
      .meta({ description: 'Unique identifier for the channel group within a project.' }),
    name: z.string().meta({ description: 'The human-readable name of the channel group.' }),
    operator: z
      .enum(['any', 'all'])
      .meta({
        description:
          "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
      }),
    source: z
      .enum(['system', 'user'])
      .meta({ description: 'Whether this channel group was created by the system or a user.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the channel group was last updated.' }),
    visible_in: z
      .array(z.enum(['workflow', 'broadcast']))
      .meta({
        description:
          'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A group of channels with rules for when they are applicable.',
    examples: [
      {
        channel_rules: [
          {
            channel: {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              custom_icon_url: null,
              id: '01234567-89ab-cdef-0123-456789abcdef',
              key: 'my-sendgrid-channel',
              name: 'My Sendgrid Channel',
              provider: 'sendgrid',
              type: 'email',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
            created_at: '2021-01-01T00:00:00Z',
            index: 0,
            rule_type: 'always',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        channel_type: 'push',
        created_at: '2021-01-01T00:00:00Z',
        key: 'push-group',
        name: 'Push Notification Group',
        operator: 'any',
        source: 'user',
        updated_at: '2021-01-01T00:00:00Z',
        visible_in: ['workflow', 'broadcast'],
      },
    ],
  })

export type ChannelGroup = z.infer<typeof ChannelGroupSchema>

export const WrappedChannelGroupResponseSchema = z
  .object({ channel_group: ChannelGroupSchema })
  .meta({
    description: 'Wraps the ChannelGroup response under the `channel_group` key.',
    examples: [
      {
        channel_group: {
          channel_rules: [
            {
              channel: {
                archived_at: null,
                created_at: '2021-01-01T00:00:00Z',
                custom_icon_url: null,
                id: '01234567-89ab-cdef-0123-456789abcdef',
                key: 'my-sendgrid-channel',
                name: 'My Sendgrid Channel',
                provider: 'sendgrid',
                type: 'email',
                updated_at: '2021-01-01T00:00:00Z',
                visible_in: ['workflow', 'broadcast'],
              },
              created_at: '2021-01-01T00:00:00Z',
              index: 0,
              rule_type: 'always',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          channel_type: 'push',
          created_at: '2021-01-01T00:00:00Z',
          key: 'push-group',
          name: 'Push Notification Group',
          operator: 'any',
          source: 'user',
          updated_at: '2021-01-01T00:00:00Z',
          visible_in: ['workflow', 'broadcast'],
        },
      },
    ],
  })

export type WrappedChannelGroupResponse = z.infer<typeof WrappedChannelGroupResponseSchema>

export const PaginatedWarehouseSyncResponseSchema = z
  .object({
    entries: z.array(WarehouseSyncSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            change_tracking: { last_modified_column: 'updated_at' },
            created_at: '2026-10-01T12:00:00Z',
            description: 'Syncs users from the analytics warehouse',
            enabled: true,
            environment: 'development',
            frequency_minutes: 60,
            has_unpublished_changes: false,
            key: 'users',
            last_failure: null,
            last_published_at: '2026-11-01T12:00:00Z',
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            publish_error: null,
            sha: 'abc123def456',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            status: 'live',
            target: null,
            target_type: 'user',
            updated_at: '2026-11-01T12:00:00Z',
            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
            warehouse_key: 'analytics',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedWarehouseSyncResponse = z.infer<typeof PaginatedWarehouseSyncResponseSchema>

export const WrappedGoalResourceAttachmentResponseSchema = z
  .object({ attachment: GoalResourceAttachmentSchema })
  .meta({
    description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
    examples: [
      {
        attachment: {
          attribution_window_days: 7,
          goal_key: 'trial-conversion',
          resource_key: 'trial-onboarding',
          resource_type: 'workflow',
        },
      },
    ],
  })

export type WrappedGoalResourceAttachmentResponse = z.infer<
  typeof WrappedGoalResourceAttachmentResponseSchema
>

export const WrappedEmailLayoutResponseSchema = z
  .object({ email_layout: EmailLayoutSchema })
  .meta({
    description: 'Wraps the EmailLayout response under the `email_layout` key.',
    examples: [
      {
        email_layout: {
          branding_overrides: {
            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
            dark_primary_color: '#1A1A2E',
            dark_primary_color_contrast: '#FFFFFF',
            primary_color: '#4F46E5',
            primary_color_contrast: '#FFFFFF',
          },
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          footer_links: [{ text: 'Example', url: 'http://example.com' }],
          html_layout: '<html><body>Hello, world!</body></html>',
          key: 'transactional',
          name: 'Transactional',
          sha: '1234567890',
          text_layout: 'Hello, world!',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedEmailLayoutResponse = z.infer<typeof WrappedEmailLayoutResponseSchema>

export const UpdateEnvironmentRequestSchema = z
  .object({
    hide_pii_data: z
      .boolean()
      .meta({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      })
      .exactOptional(),
    label_color: z
      .string()
      .meta({
        description: 'A 3- or 6-digit hex color code for the environment label in the dashboard.',
      })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description:
          "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
    examples: [{ hide_pii_data: true, label_color: '#6678D6', name: 'QA' }],
  })

export type UpdateEnvironmentRequest = z.infer<typeof UpdateEnvironmentRequestSchema>

export const SourceEventSchema = z
  .object({
    event: z.string().meta({ description: 'The decoded event name.' }),
    last_received_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when this event was last received.' }),
  })
  .meta({
    description: 'A known unique event received by a source.',
    examples: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }],
  })

export type SourceEvent = z.infer<typeof SourceEventSchema>

export const SourceEventsResponseSchema = z
  .object({
    entries: z
      .array(SourceEventSchema)
      .meta({ description: 'The known unique events for the requested source and environment.' }),
  })
  .meta({
    description: 'A list of known unique source events.',
    examples: [{ entries: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] }],
  })

export type SourceEventsResponse = z.infer<typeof SourceEventsResponseSchema>

export const WrappedPartialRequestRequestSchema = z
  .object({ partial: PartialRequestSchema })
  .meta({
    description: 'Wraps the PartialRequest request under the partial key.',
    examples: [
      {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          input_schema: [
            {
              key: 'text_field',
              label: 'My text field',
              settings: {
                description: 'A description of the text field',
                max_length: 100,
                min_length: 10,
                required: true,
              },
              type: 'text',
            },
          ],
          name: 'My Partial',
          type: 'html',
          visual_block_enabled: true,
        },
      },
    ],
  })

export type WrappedPartialRequestRequest = z.infer<typeof WrappedPartialRequestRequestSchema>

export const WrappedGoalResponseSchema = z
  .object({ goal: GoalSchema })
  .meta({
    description: 'Wraps the Goal response under the `goal` key.',
    examples: [
      {
        goal: {
          condition: {
            event: {
              event_key: 'order.completed',
              event_type: 'integration_source',
              integration_source_key: 'stripe',
              recipient_path: 'body.userId',
            },
            match_conditions: [
              {
                conditions: [
                  { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                ],
                operator: 'and',
              },
            ],
          },
          created_at: '2024-06-01T00:00:00Z',
          description: 'Tracks when a trial user converts to paid',
          environment: 'development',
          key: 'trial-conversion',
          name: 'Trial Conversion',
          sha: 'abc123def456',
          updated_at: '2024-06-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedGoalResponse = z.infer<typeof WrappedGoalResponseSchema>

export const HeadlessAccountSchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the account and its token are deleted unless a person claims the account first.',
      }),
    status: z
      .literal('provisioning')
      .meta({ description: 'The account is still being set up. Poll the status endpoint.' }),
    token: z
      .string()
      .meta({
        description:
          'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
      }),
  })
  .meta({
    description:
      'A headless account an agent created, with the service token the agent uses to work in it.',
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'provisioning',
        token: 'knock_st_1234567890',
      },
    ],
  })

export type HeadlessAccount = z.infer<typeof HeadlessAccountSchema>

export const ArchiveWorkflowResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    workflow: WorkflowSchema,
  })
  .meta({
    description: 'The response from archiving a workflow.',
    examples: [
      {
        result: 'success',
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  })

export type ArchiveWorkflowResponse = z.infer<typeof ArchiveWorkflowResponseSchema>

export const ObjectRecipientReferenceSchema = z
  .object({
    collection: z.string().meta({ description: 'The collection of the object.' }),
    id: z.string().meta({ description: 'The ID of the object.' }),
  })
  .meta({
    description: 'An object reference.',
    examples: [{ collection: 'projects', id: 'project_1' }],
  })

export type ObjectRecipientReference = z.infer<typeof ObjectRecipientReferenceSchema>

export const EnvironmentDefaultsSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of when the defaults were first set. Null when no defaults have been set.',
      }),
    preference_set: EnvironmentDefaultsPreferenceSetSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
      }),
  })
  .meta({
    description: 'The default settings for an environment.',
    examples: [
      {
        created_at: '2026-10-31T19:59:03Z',
        preference_set: {
          categories: {
            marketing: false,
            transactional: { channel_types: { email: true, push: true } },
          },
          channel_types: { email: true, sms: false },
          workflows: { 'new-comment': { channel_types: { push: false } } },
        },
        updated_at: '2026-11-03T12:00:00Z',
      },
    ],
  })

export type EnvironmentDefaults = z.infer<typeof EnvironmentDefaultsSchema>

export const PreviewTemplateRequestSchema = z
  .object({
    actor: z
      .union([RecipientReferenceSchema, z.any().nullable()])
      .meta({ description: 'The actor to reference in the preview.' })
      .exactOptional(),
    channel_type: z
      .enum(['email', 'sms', 'push', 'chat', 'in_app_feed'])
      .meta({ description: 'The channel type of the template to preview.' }),
    data: z
      .any()
      .meta({ description: 'The data to pass to the template for rendering.' })
      .exactOptional(),
    layout: z
      .object({
        html_content: z
          .string()
          .nullable()
          .meta({
            description:
              'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
          })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({ description: 'The key of an existing email layout to use.' })
          .exactOptional(),
        text_content: z
          .string()
          .nullable()
          .meta({ description: 'Inline text content for the layout.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
      })
      .exactOptional(),
    recipient: RecipientReferenceSchema,
    template: z
      .union([
        EmailTemplateSchema,
        SmsTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        InAppFeedTemplateSchema,
      ])
      .meta({ description: 'The template content to preview. Structure depends on channel_type.' }),
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The tenant to associate with the preview. Must not contain whitespace.',
      })
      .exactOptional(),
    workflow: z
      .object({
        categories: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Workflow categories.' })
          .exactOptional(),
        commercial: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the workflow is marked as commercial messaging.' })
          .exactOptional(),
        key: z.string().meta({ description: 'The workflow key.' }),
        override_preferences: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to preview a template, without requiring a template to be persisted within Knock.',
    examples: [
      {
        channel_type: 'email',
        data: { order_id: 123 },
        recipient: 'user_123',
        template: {
          html_body: '<p>Welcome!</p>',
          settings: { layout_key: 'default' },
          subject: 'Hello {{ recipient.name }}',
        },
      },
    ],
  })

export type PreviewTemplateRequest = z.infer<typeof PreviewTemplateRequestSchema>

export const UserRecipientReferenceSchema = z
  .string()
  .meta({ description: 'A user ID.', examples: ['user_1'] })

export type UserRecipientReference = z.infer<typeof UserRecipientReferenceSchema>

export const ArchiveGuideResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({ description: 'The response from archiving a guide.', examples: [{ result: 'success' }] })

export type ArchiveGuideResponse = z.infer<typeof ArchiveGuideResponseSchema>

export const BroadcastRunRequestSchema = z
  .strictObject({
    recipient: z
      .strictObject({ id: z.string().meta({ description: 'The ID of the user.' }) })
      .meta({ description: 'The user to run the broadcast for.' }),
    settings: z
      .strictObject({
        sandbox_mode: z
          .boolean()
          .meta({
            description:
              "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
          })
          .exactOptional(),
        skip_delay: z
          .boolean()
          .meta({ description: 'Whether to skip delay steps during the run.' })
          .exactOptional(),
      })
      .meta({ description: 'Settings that control how the broadcast run executes.' })
      .exactOptional(),
    step_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
      })
      .exactOptional(),
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The tenant to associate the broadcast run with. Must not contain whitespace.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to run a broadcast for a recipient.',
    examples: [
      {
        recipient: { id: 'user_1' },
        settings: { sandbox_mode: true, skip_delay: true },
        tenant: 'tenant_1',
      },
    ],
  })

export type BroadcastRunRequest = z.infer<typeof BroadcastRunRequestSchema>

export const GoalRequestSchema = z
  .object({
    condition: GoalConditionSchema,
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional description for the goal. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
  })
  .meta({
    description: 'A goal payload for upsert or validate.',
    examples: [
      {
        condition: {
          event: {
            event_key: 'order.completed',
            event_type: 'integration_source',
            integration_source_key: 'stripe',
            recipient_path: 'body.userId',
          },
          match_conditions: [
            {
              conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
              operator: 'and',
            },
          ],
        },
        description: 'Tracks when a trial user converts to paid',
        name: 'Trial Conversion',
      },
    ],
  })

export type GoalRequest = z.infer<typeof GoalRequestSchema>

export const WrappedGoalRequestRequestSchema = z
  .object({ goal: GoalRequestSchema })
  .meta({
    description: 'Wraps the GoalRequest request under the goal key.',
    examples: [
      {
        goal: {
          condition: {
            event: {
              event_key: 'order.completed',
              event_type: 'integration_source',
              integration_source_key: 'stripe',
              recipient_path: 'body.userId',
            },
            match_conditions: [
              {
                conditions: [
                  { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                ],
                operator: 'and',
              },
            ],
          },
          description: 'Tracks when a trial user converts to paid',
          name: 'Trial Conversion',
        },
      },
    ],
  })

export type WrappedGoalRequestRequest = z.infer<typeof WrappedGoalRequestRequestSchema>

export const ArchiveGoalResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({ description: 'The response from archiving a goal.', examples: [{ result: 'success' }] })

export type ArchiveGoalResponse = z.infer<typeof ArchiveGoalResponseSchema>

export const PartialSchema = z
  .object({
    content: z.string().meta({ description: 'The partial content.' }),
    description: z
      .string()
      .meta({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the partial exists.' })
      .exactOptional(),
    icon_name: z
      .string()
      .meta({ description: 'The name of the icon to be used in the visual editor.' })
      .exactOptional(),
    input_schema: z
      .array(
        z.union([
          MessageTypeBooleanFieldSchema,
          MessageTypeButtonFieldSchema,
          MessageTypeColorFieldSchema,
          MessageTypeImageFieldSchema,
          MessageTypeJsonFieldSchema,
          MessageTypeListFieldSchema,
          MessageTypeMarkdownFieldSchema,
          MessageTypeMultiSelectFieldSchema,
          MessageTypeNumberFieldSchema,
          MessageTypeSelectFieldSchema,
          MessageTypeTextFieldSchema,
          MessageTypeTextareaFieldSchema,
          MessageTypeUrlFieldSchema,
        ]),
      )
      .meta({ description: 'The field types available for the partial.' })
      .exactOptional(),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the partial was created.' }),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({
        description: 'A name for the partial. Must be at maximum 255 characters in length.',
      }),
    type: z
      .enum(['html', 'text', 'json', 'markdown'])
      .meta({ description: "The partial type. One of 'html', 'json', 'markdown', 'text'." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the partial was last updated.' }),
    valid: z
      .boolean()
      .meta({ description: 'Whether the partial and its content are in a valid state.' }),
    visual_block_enabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A partial is a reusable piece of content that can be used in a template.',
    examples: [
      {
        content: '<p>Hello, world!</p>',
        description: 'This is a test partial',
        environment: 'development',
        icon_name: 'icon-name',
        input_schema: [
          {
            key: 'text_field',
            label: 'My text field',
            settings: {
              description: 'A description of the text field',
              max_length: 100,
              min_length: 10,
              required: true,
            },
            type: 'text',
          },
        ],
        inserted_at: '2021-01-01T00:00:00Z',
        key: 'my-partial',
        name: 'My Partial',
        type: 'html',
        updated_at: '2021-01-01T00:00:00Z',
        valid: true,
        visual_block_enabled: true,
      },
    ],
  })

export type Partial = z.infer<typeof PartialSchema>

export const WrappedPartialResponseSchema = z
  .object({ partial: PartialSchema })
  .meta({
    description: 'Wraps the Partial response under the `partial` key.',
    examples: [
      {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
          input_schema: [
            {
              key: 'text_field',
              label: 'My text field',
              settings: {
                description: 'A description of the text field',
                max_length: 100,
                min_length: 10,
                required: true,
              },
              type: 'text',
            },
          ],
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      },
    ],
  })

export type WrappedPartialResponse = z.infer<typeof WrappedPartialResponseSchema>

export const WrappedTagRequestRequestSchema = z
  .object({ tag: TagRequestSchema })
  .meta({
    description: 'Wraps the TagRequest request under the tag key.',
    examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
  })

export type WrappedTagRequestRequest = z.infer<typeof WrappedTagRequestRequestSchema>

export const PreviewEmailLayoutResponseSchema = z
  .object({
    errors: z
      .array(
        z
          .object({
            field: z
              .string()
              .nullable()
              .meta({ description: 'The layout field that caused the error, if available.' })
              .exactOptional(),
            line: z
              .int()
              .nullable()
              .meta({ description: 'The line number where the error occurred, if available.' })
              .exactOptional(),
            message: z.string().meta({ description: 'A human-readable description of the error.' }),
          })
          .meta({ description: 'A rendering error with optional location information.' }),
      )
      .nullable()
      .meta({
        description:
          'A list of errors encountered during rendering. Present when result is "error".',
      })
      .exactOptional(),
    layout: z
      .object({
        html_body: z
          .string()
          .nullable()
          .meta({ description: 'The fully rendered HTML body of the email layout.' })
          .exactOptional(),
        text_body: z
          .string()
          .nullable()
          .meta({ description: 'The fully rendered plain text body of the email layout.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The rendered email layout, ready to be previewed.' })
      .exactOptional(),
    result: z.enum(['success', 'error']).meta({ description: 'The result of the preview.' }),
  })
  .meta({
    description: 'A response to an email layout preview request.',
    examples: [
      {
        layout: {
          html_body: '<html><body>Hello John! Welcome to Acme!</body></html>',
          text_body: 'Hello John! Welcome to Acme!',
        },
        result: 'success',
      },
    ],
  })

export type PreviewEmailLayoutResponse = z.infer<typeof PreviewEmailLayoutResponseSchema>

export const ArchivePartialResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from archiving a partial.',
    examples: [{ result: 'success' }],
  })

export type ArchivePartialResponse = z.infer<typeof ArchivePartialResponseSchema>

export const AssetUploadSchema = z
  .object({
    content_length: z
      .int()
      .meta({ description: 'The byte length the PUT must send as Content-Length.' }),
    expires_in: z.int().meta({ description: 'Seconds until the upload URL expires.' }),
    filename: z
      .string()
      .nullable()
      .meta({ description: 'The filename from the request, when one was sent.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The storage key to send when creating the asset.' }),
    mime_type: z.string().meta({ description: 'The MIME type the PUT must send as Content-Type.' }),
    upload_url: z
      .string()
      .meta({
        description:
          'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
      }),
  })
  .meta({
    description: 'A time-limited permission to upload an asset file directly to storage.',
    examples: [
      {
        content_length: 20480,
        expires_in: 300,
        filename: 'logo.png',
        key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png',
        mime_type: 'image/png',
        upload_url: 'https://account-assets.example/acc_123/proj_123/file.png?X-Amz-Signature=sig',
      },
    ],
  })

export type AssetUpload = z.infer<typeof AssetUploadSchema>

export const UpsertEnvironmentDefaultsRequestSchema = z
  .object({ preference_set: EnvironmentDefaultsPreferenceSetSchema })
  .meta({
    description:
      'A request to replace the default settings for an environment. Send `preference_set` as `null` to clear the defaults.',
    examples: [
      {
        preference_set: {
          categories: { marketing: false },
          channel_types: { email: true, sms: false },
          workflows: { 'new-comment': { channel_types: { push: false } } },
        },
      },
    ],
  })

export type UpsertEnvironmentDefaultsRequest = z.infer<
  typeof UpsertEnvironmentDefaultsRequestSchema
>

export const AuditLogLocationSchema = z
  .object({
    city: z.string().nullable().meta({ description: 'The city.' }).exactOptional(),
    country_code: z.string().nullable().meta({ description: 'The country code.' }).exactOptional(),
    region_code: z.string().nullable().meta({ description: 'The region code.' }).exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The location derived from the request IP address.',
    examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
  })

export type AuditLogLocation = z.infer<typeof AuditLogLocationSchema>

export const WrappedWorkflowResponseSchema = z.object({ workflow: WorkflowSchema }).meta({
  description: 'Wraps the Workflow response under the `workflow` key.',
  examples: [
    {
      workflow: {
        active: false,
        categories: ['marketing', 'black-friday'],
        conditions: {
          all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
        },
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'This is a dummy workflow for demo purposes.',
        environment: 'development',
        key: 'december-16-demo',
        name: 'december-16-demo',
        settings: { override_preferences: true },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        steps: [
          {
            channel_key: 'in-app-feed',
            channel_type: 'in_app_feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ data.onboarding_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
            },
            type: 'channel',
          },
          { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
          {
            channel_key: 'postmark',
            channel_type: 'email',
            ref: 'email_1',
            template: {
              html_body:
                "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
              settings: { layout_key: 'default' },
              subject: 'Welcome to {{ vars.app_name }}!',
            },
            type: 'channel',
          },
        ],
        tags: ['onboarding', 'growth'],
        trigger_data_json_schema: {
          properties: { onboarding_url: { type: 'string' } },
          required: ['onboarding_url'],
          type: 'object',
        },
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
        trigger_frequency: 'every_trigger',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    },
  ],
})

export type WrappedWorkflowResponse = z.infer<typeof WrappedWorkflowResponseSchema>

export const PaginatedMessageTypeResponseSchema = z
  .object({
    entries: z.array(MessageTypeSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of MessageType. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedMessageTypeResponse = z.infer<typeof PaginatedMessageTypeResponseSchema>

export const HeadlessAccountChallengeSchema = z
  .object({
    algorithm: z.literal('sha256').meta({ description: 'The hash function to use.' }),
    challenge: z
      .string()
      .meta({ description: 'The challenge to hash. It can be used for one account.' }),
    difficulty: z
      .int()
      .min(0)
      .meta({ description: 'How many leading zero bits the hash must have.' }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the challenge stops being accepted.' }),
  })
  .meta({
    description:
      'A proof-of-work challenge. Find a nonce for which the SHA-256 hash of `<challenge>:<nonce>` starts with `difficulty` zero bits, then send both when creating the account. A difficulty of 0 means no proof of work is needed right now.',
    examples: [
      {
        algorithm: 'sha256',
        challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
        difficulty: 20,
        expires_at: '2026-10-29T12:05:00.000Z',
      },
    ],
  })

export type HeadlessAccountChallenge = z.infer<typeof HeadlessAccountChallengeSchema>

export const ExchangeForApiKeyResponseSchema = z
  .object({
    api_key: z
      .string()
      .meta({
        description: 'The API key exchanged from the service token, of the requested `type`.',
      }),
  })
  .meta({
    description: 'Returns an API key that can be used to make requests to the public API.',
    examples: [{ api_key: 'sk_1234567890' }],
  })

export type ExchangeForApiKeyResponse = z.infer<typeof ExchangeForApiKeyResponseSchema>

export const GuideScheduledActivationParamsSchema = z
  .object({
    from: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
        examples: ['2024-03-20T10:00:00Z'],
      })
      .exactOptional(),
    until: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
        examples: ['2024-03-21T10:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to schedule the activation of a guide. At least one of from or until must be provided.',
    examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
  })

export type GuideScheduledActivationParams = z.infer<typeof GuideScheduledActivationParamsSchema>

export const PreviewWorkflowTemplateRequestSchema = z
  .object({
    actor: z
      .union([RecipientReferenceSchema, z.any().nullable()])
      .meta({ description: 'The actor to reference in the the workflow run.' })
      .exactOptional(),
    data: z
      .any()
      .meta({ description: 'The data to pass to the workflow template for rendering.' })
      .exactOptional(),
    recipient: RecipientReferenceSchema,
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The tenant to associate the workflow with. Must not contain whitespace.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to preview a workflow template.',
    examples: [{ actor: 'dnedry', data: { park_id: 1 }, recipient: 'dnedry', tenant: 'acme-corp' }],
  })

export type PreviewWorkflowTemplateRequest = z.infer<typeof PreviewWorkflowTemplateRequestSchema>

export const TagsResponseSchema = z
  .object({ entries: z.array(TagSchema).meta({ description: 'Tags, ordered by name.' }) })
  .meta({
    description: "A list of tags in the project's catalog.",
    examples: [
      {
        entries: [
          {
            color: '#3B82F6',
            created_at: '2021-01-01T00:00:00Z',
            description: 'Billing-related workflows',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
      },
    ],
  })

export type TagsResponse = z.infer<typeof TagsResponseSchema>

export const TranslationRequestSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
      }),
    format: z
      .enum(['json', 'po'])
      .meta({
        description:
          'Indicates whether content is a JSON encoded object string or a string in the PO format.',
        examples: ['json'],
      }),
  })
  .meta({
    description:
      'A translation object with a content attribute used to update or create a translation.',
    examples: [{ content: '{"hello":"Hello, world!"}', format: 'json' }],
  })

export type TranslationRequest = z.infer<typeof TranslationRequestSchema>

export const WrappedTranslationRequestRequestSchema = z
  .object({ translation: TranslationRequestSchema })
  .meta({
    description: 'Wraps the TranslationRequest request under the translation key.',
    examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
  })

export type WrappedTranslationRequestRequest = z.infer<
  typeof WrappedTranslationRequestRequestSchema
>

export const PaginatedWorkflowResponseSchema = z
  .object({
    entries: z.array(WorkflowSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Workflow. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedWorkflowResponse = z.infer<typeof PaginatedWorkflowResponseSchema>

export const MemberSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the member joined the account.' }),
    id: z.uuid().meta({ description: 'The unique identifier of the member.' }),
    role: z
      .enum(['owner', 'admin', 'member', 'production_only_member', 'billing', 'support'])
      .meta({ description: "The member's role in the account." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the member was last updated.' }),
    user: MemberUserSchema,
  })
  .meta({
    description: 'A member of the account.',
    examples: [
      {
        created_at: '2024-01-15T10:30:00Z',
        id: 'd4b8e8e0-1234-5678-9abc-def012345678',
        role: 'admin',
        updated_at: '2024-06-20T14:45:00Z',
        user: {
          avatar_url: 'https://www.gravatar.com/avatar/abc123',
          created_at: '2024-01-10T08:00:00Z',
          email: 'jane@example.com',
          id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
          name: 'Jane Doe',
          updated_at: '2024-06-18T12:00:00Z',
        },
      },
    ],
  })

export type Member = z.infer<typeof MemberSchema>

export const PaginatedMemberResponseSchema = z
  .object({
    entries: z.array(MemberSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Member. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            created_at: '2024-01-15T10:30:00Z',
            id: 'd4b8e8e0-1234-5678-9abc-def012345678',
            role: 'admin',
            updated_at: '2024-06-20T14:45:00Z',
            user: {
              avatar_url: 'https://www.gravatar.com/avatar/abc123',
              created_at: '2024-01-10T08:00:00Z',
              email: 'jane@example.com',
              id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
              name: 'Jane Doe',
              updated_at: '2024-06-18T12:00:00Z',
            },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedMemberResponse = z.infer<typeof PaginatedMemberResponseSchema>

export const PaginatedAuditLogResponseSchema = z
  .object({
    entries: z.array(AuditLogSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            action: 'workflow.updated',
            actor: {
              email: 'ada@example.com',
              id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
              name: 'Ada Lovelace',
            },
            agent_session_id: null,
            environment: 'development',
            id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
            inserted_at: '2026-10-15T18:04:00Z',
            ip_address: '203.0.113.10',
            location: { city: 'New York', country_code: 'US', region_code: 'NY' },
            project_id: '11111111-2222-3333-4444-555555555555',
            request_id: 'req_01HZX',
            request_source: 'dashboard',
            resource: {
              id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
              identifier: 'welcome',
              type: 'workflow',
            },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedAuditLogResponse = z.infer<typeof PaginatedAuditLogResponseSchema>

export const SourcesResponseSchema = z
  .object({
    entries: z
      .array(
        z
          .object({
            custom_image_url: z
              .string()
              .nullable()
              .meta({ description: 'Custom image URL for the source.' })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ description: 'Source description.' })
              .exactOptional(),
            environment_settings: z
              .record(z.string(), SourceEnvironmentSettingsSchema)
              .nullable()
              .meta({
                description:
                  'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
              })
              .exactOptional(),
            key: z.string().meta({ description: 'Source key.' }),
            name: z.string().meta({ description: 'Source display name.' }),
          })
          .meta({ description: 'A source summary.' }),
      )
      .meta({ description: 'Sources.' }),
  })
  .meta({
    description: 'Sources connected to the project.',
    examples: [
      {
        entries: [
          {
            custom_image_url: null,
            description: 'Receives webhook events',
            key: 'webhook',
            name: 'Webhook',
          },
        ],
      },
    ],
  })

export type SourcesResponse = z.infer<typeof SourcesResponseSchema>

export const AuditLogResourceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The stored id of the resource. External user and object ids are not UUIDs.',
      }),
    identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
        examples: ['welcome'],
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the resource.', examples: ['workflow'] }),
  })
  .meta({
    description:
      'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
    examples: [
      { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
    ],
  })

export type AuditLogResource = z.infer<typeof AuditLogResourceSchema>

export const PaginatedWarehouseResponseSchema = z
  .object({
    entries: z.array(WarehouseSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Warehouse. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            connection_error: null,
            connection_settings: {
              database: 'ANALYTICS',
              host: 'acme.snowflakecomputing.com',
              port: 443,
              username: 'KNOCK',
            },
            connection_status: 'connected',
            created_at: '2026-10-01T12:00:00Z',
            key: 'analytics',
            last_tested_at: '2026-11-01T12:00:00Z',
            name: 'Analytics',
            type: 'snowflake',
            updated_at: '2026-11-01T12:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedWarehouseResponse = z.infer<typeof PaginatedWarehouseResponseSchema>

export const HeadlessAccountStatusSchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When an unclaimed account is deleted, or null once it has been claimed.',
      }),
    status: z
      .enum(['provisioning', 'unclaimed', 'claimed', 'expired'])
      .meta({
        description:
          'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
      }),
    usage_limits: z
      .object({
        message_limit: z
          .int()
          .nullable()
          .meta({ description: 'How many messages the account can send.' }),
        workflow_run_limit: z
          .int()
          .nullable()
          .meta({
            description: 'How many workflow runs, one per recipient, the account can trigger.',
          }),
      })
      .meta({
        description:
          'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
      }),
  })
  .meta({
    description: 'Where a headless account stands, from the point of view of the agent.',
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'unclaimed',
        usage_limits: { message_limit: 100, workflow_run_limit: 100 },
      },
    ],
  })

export type HeadlessAccountStatus = z.infer<typeof HeadlessAccountStatusSchema>

export const WrappedReusableRequestRequestRequestSchema = z
  .object({ reusable_request: ReusableRequestRequestSchema })
  .meta({
    description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
    examples: [
      {
        reusable_request: {
          description: 'Loads a user from the API.',
          name: 'Fetch user',
          settings: {
            body: null,
            headers: [{ key: 'X-API-Key', value: '1234567890' }],
            method: 'get',
            query_params: [{ key: 'key', value: 'value' }],
            response_path: null,
            signing_key: null,
            url: 'https://example.com',
          },
          type: 'http_fetch',
        },
      },
    ],
  })

export type WrappedReusableRequestRequestRequest = z.infer<
  typeof WrappedReusableRequestRequestRequestSchema
>

export const RequestTemplateHeadersStringSchema = z
  .string()
  .meta({
    description: 'A template string that should resolve to a JSON object representing the headers.',
    examples: ['{{ data.request_headers }}'],
  })

export type RequestTemplateHeadersString = z.infer<typeof RequestTemplateHeadersStringSchema>

export const PreviewWorkflowTemplateResponseSchema = z
  .object({
    content_type: z
      .enum(['email', 'in_app_feed', 'push', 'chat', 'sms', 'http'])
      .meta({ description: 'The content type of the preview.' }),
    result: z.enum(['success', 'error']).meta({ description: 'The result of the preview.' }),
    template: z
      .union([
        EmailTemplateSchema,
        InAppFeedTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        SmsTemplateSchema,
        RequestTemplateSchema,
      ])
      .meta({ description: 'The rendered template, ready to be previewed.' }),
  })
  .meta({
    description: 'A response to a preview workflow template request.',
    examples: [
      {
        content_type: 'email',
        result: 'success',
        template: {
          html_body:
            "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
          settings: { layout_key: 'default' },
          subject: 'Welcome to {{ vars.app_name }}',
          text_body:
            'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
        },
      },
    ],
  })

export type PreviewWorkflowTemplateResponse = z.infer<typeof PreviewWorkflowTemplateResponseSchema>

export const WrappedPreferenceCategoryResponseSchema = z
  .object({ preference_category: PreferenceCategorySchema })
  .meta({
    description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
    examples: [
      {
        preference_category: {
          created_at: '2021-01-01T00:00:00Z',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedPreferenceCategoryResponse = z.infer<
  typeof WrappedPreferenceCategoryResponseSchema
>

export const WrappedWarehouseSyncRequestRequestSchema = z
  .object({ warehouse_sync: WarehouseSyncRequestSchema })
  .meta({
    description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
    ],
  })

export type WrappedWarehouseSyncRequestRequest = z.infer<
  typeof WrappedWarehouseSyncRequestRequestSchema
>

export const PaginatedChannelGroupResponseSchema = z
  .object({
    entries: z.array(ChannelGroupSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            channel_rules: [
              {
                channel: {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  custom_icon_url: null,
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  key: 'my-sendgrid-channel',
                  name: 'My Sendgrid Channel',
                  provider: 'sendgrid',
                  type: 'email',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
                created_at: '2021-01-01T00:00:00Z',
                index: 0,
                rule_type: 'always',
                updated_at: '2021-01-01T00:00:00Z',
              },
            ],
            channel_type: 'push',
            created_at: '2021-01-01T00:00:00Z',
            key: 'push-group',
            name: 'Push Notification Group',
            operator: 'any',
            source: 'user',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedChannelGroupResponse = z.infer<typeof PaginatedChannelGroupResponseSchema>

export const WhoamiResponseSchema = z
  .object({
    account_features: z
      .object({
        batch_items_render_limit_allowed: z
          .boolean()
          .meta({ description: 'Whether batch rendering limits can be configured.' })
          .exactOptional(),
        custom_branding_allowed: z
          .boolean()
          .meta({ description: 'Whether custom branding can be applied to notifications.' })
          .exactOptional(),
        data_retention_days: z
          .int()
          .nullable()
          .meta({ description: 'Number of days data is retained, null for unlimited retention.' })
          .exactOptional(),
        data_warehouse_extension_allowed: z
          .boolean()
          .meta({ description: 'Whether data warehouse integration extensions are available.' })
          .exactOptional(),
        datadog_extension_allowed: z
          .boolean()
          .meta({ description: 'Whether Datadog integration extension is available.' })
          .exactOptional(),
        dsync_allowed: z
          .boolean()
          .meta({ description: 'Whether directory sync functionality is available.' })
          .exactOptional(),
        guides_monthly_notified_recipients_limit: z
          .int()
          .nullable()
          .meta({
            description: 'Monthly limit for guide notification recipients, null for unlimited.',
          })
          .exactOptional(),
        guides_per_tenant_scope_allowed: z
          .boolean()
          .meta({ description: 'Whether per-tenant scope for guide messages is allowed.' })
          .exactOptional(),
        heap_extension_allowed: z
          .boolean()
          .meta({ description: 'Whether Heap integration extension is available.' })
          .exactOptional(),
        knock_branding_required: z
          .boolean()
          .meta({ description: 'Whether Knock branding is required to be displayed.' })
          .exactOptional(),
        litmus_email_preview_allowed: z
          .boolean()
          .meta({ description: 'Whether Litmus email preview integration is available.' })
          .exactOptional(),
        message_sent_limit: z
          .int()
          .nullable()
          .meta({ description: 'Monthly limit for messages sent, null for unlimited.' })
          .exactOptional(),
        new_relic_extension_allowed: z
          .boolean()
          .meta({ description: 'Whether New Relic integration extension is available.' })
          .exactOptional(),
        permission_groups_allowed: z
          .boolean()
          .meta({ description: 'Whether custom permission groups can be created.' })
          .exactOptional(),
        segment_extension_allowed: z
          .boolean()
          .meta({ description: 'Whether Segment integration extension is available.' })
          .exactOptional(),
        self_serve_allowed: z
          .boolean()
          .meta({ description: 'Whether self-service account management features are available.' })
          .exactOptional(),
        sso_allowed: z
          .boolean()
          .meta({ description: 'Whether single sign-on (SSO) is enabled for the account.' })
          .exactOptional(),
        tenant_preferences_allowed: z
          .boolean()
          .meta({ description: 'Whether tenant-level preferences are supported.' })
          .exactOptional(),
        translations_allowed: z
          .boolean()
          .meta({ description: 'Whether multi-language translations are supported.' })
          .exactOptional(),
      })
      .meta({ description: 'Account plan features and limits.' }),
    account_name: z.string().meta({ description: 'The display name of the account.' }),
    account_slug: z.string().meta({ description: 'The unique slug identifier for the account.' }),
    service_token_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the service token if authenticated via service token, null for OAuth contexts.',
      })
      .exactOptional(),
    type: z
      .enum(['service_token', 'oauth_context'])
      .meta({
        description:
          'The type of authentication context - either a service token or OAuth user context.',
      }),
    user_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email of the authenticated user if in OAuth context, null for service token contexts.',
      })
      .exactOptional(),
    user_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the authenticated user if in OAuth context, null for service token contexts.',
      })
      .exactOptional(),
    user_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the authenticated user if in OAuth context, null for service token contexts.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the current calling scope.',
    examples: [
      {
        account_features: {
          batch_items_render_limit_allowed: false,
          custom_branding_allowed: false,
          data_retention_days: 30,
          data_warehouse_extension_allowed: false,
          datadog_extension_allowed: true,
          dsync_allowed: false,
          guides_monthly_notified_recipients_limit: 500,
          guides_per_tenant_scope_allowed: false,
          heap_extension_allowed: false,
          knock_branding_required: true,
          litmus_email_preview_allowed: false,
          message_sent_limit: 10000,
          new_relic_extension_allowed: false,
          permission_groups_allowed: false,
          segment_extension_allowed: false,
          self_serve_allowed: true,
          sso_allowed: false,
          tenant_preferences_allowed: false,
          translations_allowed: false,
        },
        account_name: 'Acme, Inc.',
        account_slug: 'acme',
        service_token_name: 'My Service Token',
        type: 'service_token',
        user_email: null,
        user_id: null,
        user_name: null,
      },
    ],
  })

export type WhoamiResponse = z.infer<typeof WhoamiResponseSchema>

export const WebhookRequestSchema = z
  .object({
    active: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the webhook should be active.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the webhook.' })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .meta({
        description:
          'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
      }),
    url: z.string().meta({ description: 'The URL that the webhook will send events to.' }),
  })
  .meta({
    description: 'The request body for creating or updating an outbound webhook.',
    examples: [
      {
        active: true,
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        url: 'https://example.com/webhooks',
      },
    ],
  })

export type WebhookRequest = z.infer<typeof WebhookRequestSchema>

export const WrappedWebhookRequestRequestSchema = z
  .object({ webhook: WebhookRequestSchema })
  .meta({
    description: 'Wraps the WebhookRequest request under the webhook key.',
    examples: [
      {
        webhook: {
          active: true,
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          url: 'https://example.com/webhooks',
        },
      },
    ],
  })

export type WrappedWebhookRequestRequest = z.infer<typeof WrappedWebhookRequestRequestSchema>

export const WrappedMessageTypeResponseSchema = z
  .object({ message_type: MessageTypeSchema })
  .meta({
    description: 'Wraps the MessageType response under the `message_type` key.',
    examples: [
      {
        message_type: {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          deleted_at: null,
          description: 'Email message type',
          environment: 'development',
          icon_name: 'email',
          key: 'email',
          name: 'Email',
          owner: 'user',
          preview: '<div>Hello, world!</div>',
          semver: '1.0.0',
          sha: '1234567890',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          variants: [
            {
              fields: [
                {
                  key: 'text_field',
                  label: 'My text field',
                  settings: {
                    description: 'A description of the text field',
                    max_length: 100,
                    min_length: 10,
                    required: true,
                  },
                  type: 'text',
                },
              ],
              key: 'default',
              name: 'Default',
            },
          ],
        },
      },
    ],
  })

export type WrappedMessageTypeResponse = z.infer<typeof WrappedMessageTypeResponseSchema>

export const PreferenceCategoriesResponseSchema = z
  .object({
    entries: z
      .array(PreferenceCategorySchema)
      .meta({ description: 'Preference categories, ordered by name.' }),
  })
  .meta({
    description: "A list of preference categories in the project's catalog.",
    examples: [
      {
        entries: [
          {
            created_at: '2021-01-01T00:00:00Z',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
      },
    ],
  })

export type PreferenceCategoriesResponse = z.infer<typeof PreferenceCategoriesResponseSchema>

export const PaginatedItemSchemaResponseSchema = z
  .object({
    entries: z.array(ItemSchemaSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of ItemSchema. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            item_id: 'accounts',
            item_type: 'object',
            properties: [
              {
                description: "The user's current billing plan.",
                item_type: null,
                key: 'plan',
                preview_text: 'Enterprise',
                type: 'string',
                visible: true,
              },
            ],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedItemSchemaResponse = z.infer<typeof PaginatedItemSchemaResponseSchema>

export const WrappedMessageTypeRequestRequestSchema = z
  .object({ message_type: MessageTypeRequestSchema })
  .meta({
    description: 'Wraps the MessageTypeRequest request under the message_type key.',
    examples: [
      {
        message_type: {
          description: 'This is a message type',
          name: 'My Message Type',
          preview: '<div>Hello, world!</div>',
          variants: [
            {
              fields: [
                {
                  key: 'text_field',
                  label: 'My text field',
                  settings: {
                    description: 'A description of the text field',
                    max_length: 100,
                    min_length: 10,
                    required: true,
                  },
                  type: 'text',
                },
              ],
              key: 'default',
              name: 'Default',
            },
          ],
        },
      },
    ],
  })

export type WrappedMessageTypeRequestRequest = z.infer<
  typeof WrappedMessageTypeRequestRequestSchema
>

export const GuideSchema = z
  .object({
    activation_url_patterns: z
      .array(GuideActivationUrlPatternSchema)
      .meta({
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      })
      .exactOptional(),
    active: z.boolean().default(false).meta({ description: 'Whether the guide is active.' }),
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the guide was archived.' })
      .exactOptional(),
    channel_key: z
      .string()
      .meta({ description: 'The key of the channel in which the guide exists.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the guide was created.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the guide was deleted.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The slug of the environment in which the guide exists.' }),
    guide_audience_conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      }),
    name: z
      .string()
      .meta({ description: 'A name for the guide. Must be at maximum 255 characters in length.' }),
    semver: z.string().meta({ description: 'The semver of the guide.' }).exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the guide.' }),
    steps: z
      .array(GuideStepSchema)
      .meta({ description: 'A list of guide step objects in the guide.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      })
      .exactOptional(),
    target_audience_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the target audience for the guide. When not set, will default to targeting all users.',
      })
      .exactOptional(),
    target_property_conditions: z
      .union([ConditionGroupSchema, z.any().nullable()])
      .meta({
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the guide. This is derived from the message type of the guide steps.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the guide was last updated.' }),
    valid: z.boolean().meta({ description: 'Whether the guide is valid.' }).exactOptional(),
  })
  .meta({
    description:
      'A guide defines an in-app guide that can be displayed to users based on priority and other conditions.',
    examples: [
      {
        activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
        active: true,
        archived_at: null,
        channel_key: 'in-app-guide',
        created_at: '2024-01-01T00:00:00Z',
        description: 'A guide to help users get started with the application',
        environment: 'development',
        key: 'getting-started',
        name: 'Getting Started Guide',
        semver: '0.0.1',
        sha: '1234567890',
        steps: [
          {
            name: 'Welcome to the App',
            ref: 'welcome-step',
            schema_key: 'tooltip',
            schema_semver: '1.0.0',
            schema_variant_key: 'default',
            values: { text_field: 'value' },
          },
        ],
        tags: ['onboarding', 'growth'],
        target_audience_key: null,
        target_property_conditions: {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
        type: 'banner',
        updated_at: '2024-01-01T00:00:00Z',
        valid: true,
      },
    ],
  })

export type Guide = z.infer<typeof GuideSchema>

export const PaginatedGuideResponseSchema = z
  .object({
    entries: z.array(GuideSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Guide. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedGuideResponse = z.infer<typeof PaginatedGuideResponseSchema>

export const ArchiveAudienceResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from archiving an audience.',
    examples: [{ result: 'success' }],
  })

export type ArchiveAudienceResponse = z.infer<typeof ArchiveAudienceResponseSchema>

export const HeadlessAccountClaimSchema = z
  .object({
    claim_url: z
      .string()
      .meta({
        description:
          'The dashboard link the person opens and signs in with the email given when the claim started.',
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the link and code stop working.' }),
    user_code: z
      .string()
      .meta({
        description:
          'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
      }),
  })
  .meta({
    description: 'A claim an agent started for a person, with the link and code to show them.',
    examples: [
      {
        claim_url: 'https://dashboard.knock.app/claim-account?token=eyJhbGciOi',
        expires_at: '2026-10-28T12:10:00.000Z',
        user_code: '042917',
      },
    ],
  })

export type HeadlessAccountClaim = z.infer<typeof HeadlessAccountClaimSchema>

export const WrappedGuideResponseSchema = z
  .object({ guide: GuideSchema })
  .meta({
    description: 'Wraps the Guide response under the `guide` key.',
    examples: [
      {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
          steps: [
            {
              name: 'Welcome to the App',
              ref: 'welcome-step',
              schema_key: 'tooltip',
              schema_semver: '1.0.0',
              schema_variant_key: 'default',
              values: { text_field: 'value' },
            },
          ],
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
    ],
  })

export type WrappedGuideResponse = z.infer<typeof WrappedGuideResponseSchema>

export const EmailTemplateSettingsSchema = z
  .object({
    attachment_key: z
      .string()
      .nullable()
      .meta({
        description:
          "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
        examples: ['attachments'],
      })
      .exactOptional(),
    layout_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
        examples: ['default'],
      })
      .exactOptional(),
    pre_content: z
      .string()
      .nullable()
      .meta({
        description:
          'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
    examples: [{ layout_key: 'default' }],
  })

export type EmailTemplateSettings = z.infer<typeof EmailTemplateSettingsSchema>

export const EnvironmentSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the environment was created.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of when the environment was deleted.' })
      .exactOptional(),
    hide_pii_data: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      })
      .exactOptional(),
    label_color: z
      .string()
      .nullable()
      .meta({ description: 'The color of the environment label to display in the dashboard.' })
      .exactOptional(),
    last_commit_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp of the most-recent commit in the environment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A human-readable name for the environment. Cannot exceed 255 characters.',
      }),
    order: z
      .int()
      .meta({
        description:
          'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
      }),
    owner: z
      .enum(['system', 'user'])
      .meta({
        description:
          "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
        examples: ['user'],
      }),
    slug: z
      .string()
      .meta({ description: 'A unique slug for the environment. Cannot exceed 255 characters.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the environment was last updated.' }),
    visibility: z
      .enum(['visible', 'hidden'])
      .meta({
        description: 'Whether the environment is part of the account catalog.',
        examples: ['visible'],
      }),
  })
  .meta({
    description: 'An environment object.',
    examples: [
      {
        created_at: '2022-10-31T19:59:03Z',
        deleted_at: null,
        hide_pii_data: false,
        label_color: '#000000',
        last_commit_at: '2022-10-31T19:59:03Z',
        name: 'Development',
        order: 0,
        owner: 'system',
        slug: 'development',
        updated_at: '2022-10-31T19:59:03Z',
        visibility: 'visible',
      },
    ],
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const CommitAllResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the commit operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from committing all changes.',
    examples: [{ result: 'success' }],
  })

export type CommitAllResponse = z.infer<typeof CommitAllResponseSchema>

export const WrappedCommitResponseSchema = z
  .object({ commit: CommitSchema, promote_group: PromoteGroupSchema })
  .meta({
    description: 'Wraps the Commit response under the `commit` key.',
    examples: [
      {
        commit: {
          author: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_message: 'This is a commit message',
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          id: '123e4567-e89b-12d3-a456-426614174000',
          promote_group_id: null,
          promoted_from_commit_id: null,
          resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        },
        promote_group: {
          actor: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_count: 3,
          created_at: '2021-01-01T00:00:00Z',
          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
          source: 'development',
          source_type: 'environment',
          to_environment: 'production',
        },
      },
    ],
  })

export type WrappedCommitResponse = z.infer<typeof WrappedCommitResponseSchema>

export const PaginatedReusableRequestResponseSchema = z
  .object({
    entries: z.array(ReusableRequestSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedReusableRequestResponse = z.infer<
  typeof PaginatedReusableRequestResponseSchema
>

export const PaginatedCommitResponseSchema = z
  .object({
    entries: z.array(CommitSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Commit. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedCommitResponse = z.infer<typeof PaginatedCommitResponseSchema>

export const WrappedTagResponseSchema = z
  .object({ tag: TagSchema })
  .meta({
    description: 'Wraps the Tag response under the `tag` key.',
    examples: [
      {
        tag: {
          color: '#3B82F6',
          created_at: '2021-01-01T00:00:00Z',
          description: 'Billing-related workflows',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  })

export type WrappedTagResponse = z.infer<typeof WrappedTagResponseSchema>

export const HeadlessAccountCreateRequestSchema = z
  .object({
    proof_of_work: z
      .object({
        challenge: z.string().meta({ description: 'The challenge, as issued.' }),
        nonce: z
          .string()
          .max(64)
          .meta({ description: 'The nonce that solves the challenge, at most 64 bytes.' }),
      })
      .meta({
        description: 'A challenge from the challenge endpoint and the nonce that solves it.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The solved proof-of-work challenge, when one is required.',
    examples: [
      {
        proof_of_work: {
          challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
          nonce: '1048213',
        },
      },
    ],
  })

export type HeadlessAccountCreateRequest = z.infer<typeof HeadlessAccountCreateRequestSchema>

export const PaginatedPartialResponseSchema = z
  .object({
    entries: z.array(PartialSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Partial. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedPartialResponse = z.infer<typeof PaginatedPartialResponseSchema>

export const WrappedGoalAttachmentRequestRequestSchema = z
  .object({ attachment: GoalAttachmentRequestSchema })
  .meta({
    description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
    examples: [{ attachment: { attribution_window_days: 7 } }],
  })

export type WrappedGoalAttachmentRequestRequest = z.infer<
  typeof WrappedGoalAttachmentRequestRequestSchema
>

export const PaginatedChannelResponseSchema = z
  .object({
    entries: z.array(ChannelSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description: 'A paginated list of Channel. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            custom_icon_url: null,
            id: '01234567-89ab-cdef-0123-456789abcdef',
            key: 'my-sendgrid-channel',
            name: 'My Sendgrid Channel',
            provider: 'sendgrid',
            type: 'email',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedChannelResponse = z.infer<typeof PaginatedChannelResponseSchema>

export const PaginatedEnvironmentResponseSchema = z
  .object({
    entries: z.array(EnvironmentSchema).meta({ description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  })
  .meta({
    description:
      'A paginated list of Environment. Contains a list of entries and page information.',
    examples: [
      {
        entries: [
          {
            created_at: '2022-10-31T19:59:03Z',
            deleted_at: null,
            hide_pii_data: false,
            label_color: '#000000',
            last_commit_at: '2022-10-31T19:59:03Z',
            name: 'Development',
            order: 0,
            owner: 'system',
            slug: 'development',
            updated_at: '2022-10-31T19:59:03Z',
            visibility: 'visible',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
    ],
  })

export type PaginatedEnvironmentResponse = z.infer<typeof PaginatedEnvironmentResponseSchema>

export const ArchiveBroadcastResponseSchema = z
  .object({
    result: z
      .string()
      .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from archiving a broadcast.',
    examples: [{ result: 'success' }],
  })

export type ArchiveBroadcastResponse = z.infer<typeof ArchiveBroadcastResponseSchema>

export const PromoteAllResponseSchema = z
  .object({
    promote_group: PromoteGroupSchema.nullable().meta({
      description: 'A summary of the promote, or null if there were no changes to promote.',
    }),
    result: z
      .string()
      .meta({ description: 'The result of the promote operation.', examples: ['success'] }),
  })
  .meta({
    description: 'The response from promoting all changes.',
    examples: [
      {
        promote_group: {
          actor: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_count: 3,
          created_at: '2021-01-01T00:00:00Z',
          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
          source: 'development',
          source_type: 'environment',
          to_environment: 'production',
        },
        result: 'success',
      },
    ],
  })

export type PromoteAllResponse = z.infer<typeof PromoteAllResponseSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1VariablesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: VariableSchema,
})

export const putV1VariablesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: VariableRequestSchema,
  response: VariableSchema,
})

export const deleteV1VariablesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
})

export const getV1GoalsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(GoalSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Goal. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              condition: {
                event: {
                  event_key: 'order.completed',
                  event_type: 'integration_source',
                  integration_source_key: 'stripe',
                  recipient_path: 'body.userId',
                },
                match_conditions: [
                  {
                    conditions: [
                      { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                    ],
                    operator: 'and',
                  },
                ],
              },
              created_at: '2024-06-01T00:00:00Z',
              description: 'Tracks when a trial user converts to paid',
              environment: 'development',
              key: 'trial-conversion',
              name: 'Trial Conversion',
              sha: 'abc123def456',
              updated_at: '2024-06-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: ShowWorkflowResponseSchema,
})

export const putV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ workflow: WorkflowRequestSchema })
    .meta({
      description: 'Wraps the WorkflowRequest request under the workflow key.',
      examples: [
        {
          workflow: {
            name: 'My Workflow',
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
          },
        },
      ],
    }),
  response: z.object({ workflow: WorkflowSchema }).meta({
    description: 'Wraps the Workflow response under the `workflow` key.',
    examples: [
      {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  }),
})

export const deleteV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
      workflow: WorkflowSchema,
    })
    .meta({
      description: 'The response from archiving a workflow.',
      examples: [
        {
          result: 'success',
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const getV1CommitsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CommitSchema,
})

export const getV1SourcesKeyStatusHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: SourceStatusResponseSchema,
})

export const putV1PartialsPartialKeyValidateHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ partial: PartialRequestSchema })
    .meta({
      description: 'Wraps the PartialRequest request under the partial key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            name: 'My Partial',
            type: 'html',
            visual_block_enabled: true,
          },
        },
      ],
    }),
  response: z
    .object({ partial: PartialSchema })
    .meta({
      description: 'Wraps the Partial response under the `partial` key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
})

export const getV1ChannelProvidersHandler = defineHandler({
  response: ChannelProvidersResponseSchema,
})

export const getV1WhoamiHandler = defineHandler({ response: WhoamiResponseSchema })

export const getV1SourcesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('environment_settings')),
      )
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  response: SourcesResponseSchema,
})

export const postV1EmailLayoutsPreviewHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: PreviewEmailLayoutRequestSchema,
  response: PreviewEmailLayoutResponseSchema,
})

export const putV1WorkflowsWorkflowKeyValidateHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ workflow: WorkflowRequestSchema })
    .meta({
      description: 'Wraps the WorkflowRequest request under the workflow key.',
      examples: [
        {
          workflow: {
            name: 'My Workflow',
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
          },
        },
      ],
    }),
  response: z.object({ workflow: WorkflowSchema }).meta({
    description: 'Wraps the Workflow response under the `workflow` key.',
    examples: [
      {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  }),
})

export const getV1MessageTypesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(MessageTypeSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of MessageType. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              deleted_at: null,
              description: 'Email message type',
              environment: 'development',
              icon_name: 'email',
              key: 'email',
              name: 'Email',
              owner: 'user',
              preview: '<div>Hello, world!</div>',
              semver: '1.0.0',
              sha: '1234567890',
              updated_at: '2021-01-01T00:00:00Z',
              valid: true,
              variants: [
                {
                  fields: [
                    {
                      key: 'text_field',
                      label: 'My text field',
                      settings: {
                        description: 'A description of the text field',
                        max_length: 100,
                        min_length: 10,
                        required: true,
                      },
                      type: 'text',
                    },
                  ],
                  key: 'default',
                  name: 'Default',
                },
              ],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1GoalsGoalKeyHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  response: GoalSchema,
})

export const putV1GoalsGoalKeyHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ goal: GoalRequestSchema })
    .meta({
      description: 'Wraps the GoalRequest request under the goal key.',
      examples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            description: 'Tracks when a trial user converts to paid',
            name: 'Trial Conversion',
          },
        },
      ],
    }),
  response: z
    .object({ goal: GoalSchema })
    .meta({
      description: 'Wraps the Goal response under the `goal` key.',
      examples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const deleteV1GoalsGoalKeyHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a goal.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1EnvironmentsHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(EnvironmentSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of Environment. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              created_at: '2022-10-31T19:59:03Z',
              deleted_at: null,
              hide_pii_data: false,
              label_color: '#000000',
              last_commit_at: '2022-10-31T19:59:03Z',
              name: 'Development',
              order: 0,
              owner: 'system',
              slug: 'development',
              updated_at: '2022-10-31T19:59:03Z',
              visibility: 'visible',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1EnvironmentsHandler = defineHandler({
  json: CreateEnvironmentRequestSchema,
  response: EnvironmentSchema,
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: z.object({ asset_id: z.uuid() }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving an asset.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1AssetsHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(AssetSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Asset. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              asset_type: 'library_asset',
              created_at: '2021-01-01T00:00:00Z',
              filename: 'logo.png',
              id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
              mime_type: 'image/png',
              updated_at: '2021-01-01T00:00:00Z',
              url: 'https://assets.example.com/acc_123/proj_123/asset.png',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1AssetsHandler = defineHandler({
  json: AssetCreateRequestSchema,
  response: AssetSchema,
})

export const getV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: BroadcastSchema,
})

export const putV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ broadcast: BroadcastRequestSchema })
    .meta({
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
      examples: [
        {
          broadcast: {
            categories: ['announcement'],
            description: 'A broadcast to all users',
            name: 'My Broadcast',
            settings: { is_commercial: true, override_preferences: false },
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'all-users',
          },
        },
      ],
    }),
  response: z
    .object({ broadcast: BroadcastSchema })
    .meta({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      examples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const deleteV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a broadcast.',
      examples: [{ result: 'success' }],
    }),
})

export const postV1FeedbackHandler = defineHandler({
  json: FeedbackRequestSchema,
  response: z
    .object({ feedback: FeedbackSchema })
    .meta({
      description: 'Wraps the Feedback response under the `feedback` key.',
      examples: [
        {
          feedback: {
            created_at: '2021-01-01T00:00:00Z',
            id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
          },
        },
      ],
    }),
})

export const postV1TemplatesPreviewHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: PreviewTemplateRequestSchema,
  response: PreviewTemplateResponseSchema,
})

export const putV1GuidesGuideKeyActivateHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: GuideActivationParamsSchema,
  response: z
    .object({ guide: GuideSchema })
    .meta({
      description: 'Wraps the Guide response under the `guide` key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1AudiencesAudienceKeyDiscardHandler = defineHandler({
  param: z.object({ audience_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({ audience: AudienceSchema })
    .meta({
      description: 'Wraps the Audience response under the `audience` key.',
      examples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
})

export const putV1CommitsPromoteHandler = defineHandler({
  query: z.object({
    to_environment: z.string(),
    branch: z.string().exactOptional(),
    resource_type: z
      .union([
        z.enum([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
          ),
        ),
      ])
      .exactOptional(),
    resource_id: z.string().exactOptional(),
  }),
  response: z
    .object({
      promote_group: PromoteGroupSchema.nullable().meta({
        description: 'A summary of the promote, or null if there were no changes to promote.',
      }),
      result: z
        .string()
        .meta({ description: 'The result of the promote operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from promoting all changes.',
      examples: [
        {
          promote_group: {
            actor: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_count: 3,
            created_at: '2021-01-01T00:00:00Z',
            id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
            source: 'development',
            source_type: 'environment',
            to_environment: 'production',
          },
          result: 'success',
        },
      ],
    }),
})

export const putV1WarehouseSyncsWarehouseSyncKeyRunHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
})

export const getV1GuidesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(GuideSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Guide. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
              active: true,
              archived_at: null,
              channel_key: 'in-app-guide',
              created_at: '2024-01-01T00:00:00Z',
              description: 'A guide to help users get started with the application',
              environment: 'development',
              key: 'getting-started',
              name: 'Getting Started Guide',
              semver: '0.0.1',
              sha: '1234567890',
              steps: [
                {
                  name: 'Welcome to the App',
                  ref: 'welcome-step',
                  schema_key: 'tooltip',
                  schema_semver: '1.0.0',
                  schema_variant_key: 'default',
                  values: { text_field: 'value' },
                },
              ],
              tags: ['onboarding', 'growth'],
              target_audience_key: null,
              target_property_conditions: {
                all: [
                  {
                    argument: 'some_property',
                    operator: 'equal_to',
                    variable: 'recipient.property',
                  },
                ],
              },
              type: 'banner',
              updated_at: '2024-01-01T00:00:00Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1HeadlessAccountsHandler = defineHandler({
  json: HeadlessAccountCreateRequestSchema,
  response: HeadlessAccountSchema,
})

export const getV1AudiencesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(AudienceSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Audience. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              created_at: '2024-01-15T10:30:00Z',
              description: 'Customers who signed up in the last 30 days.',
              environment: 'development',
              key: 'new-customers',
              name: 'New customers',
              segments: [
                {
                  conditions: [
                    {
                      argument: '30_days_ago',
                      operator: 'greater_than',
                      property: 'recipient.created_at',
                    },
                  ],
                },
              ],
              sha: 'a1b2c3d4e5f6',
              type: 'dynamic',
              updated_at: '2024-06-20T14:45:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1HeadlessAccountsChallengeHandler = defineHandler({
  response: HeadlessAccountChallengeSchema,
})

export const putV1ReusableRequestsReusableRequestKeyDiscardHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ reusable_request: ReusableRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      examples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const getV1TranslationsHandler = defineHandler({
  query: z.object({
    locale_code: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    format: z.enum(['json', 'po']).exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(TranslationSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of Translation. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              content: '{"hello":"Hello, world!"}',
              format: 'json',
              inserted_at: '2021-01-01T00:00:00Z',
              locale_code: 'en',
              namespace: 'my_app',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1TranslationsLocaleCodeHandler = defineHandler({
  param: z.object({ locale_code: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    format: z.enum(['json', 'po']).exactOptional(),
    namespace: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: z
    .object({ translation: TranslationSchema })
    .meta({
      description: 'Wraps the Translation response under the `translation` key.',
      examples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1TranslationsLocaleCodeHandler = defineHandler({
  param: z.object({ locale_code: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    namespace: z.string(),
    tenant: z.string().exactOptional(),
    format: z.enum(['json', 'po']).exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ translation: TranslationRequestSchema })
    .meta({
      description: 'Wraps the TranslationRequest request under the translation key.',
      examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
    }),
  response: z
    .object({ translation: TranslationSchema })
    .meta({
      description: 'Wraps the Translation response under the `translation` key.',
      examples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1BroadcastsBroadcastKeyUnarchiveHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ broadcast: BroadcastSchema })
    .meta({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      examples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1GoalsGoalKeyValidateHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ goal: GoalRequestSchema })
    .meta({
      description: 'Wraps the GoalRequest request under the goal key.',
      examples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            description: 'Tracks when a trial user converts to paid',
            name: 'Trial Conversion',
          },
        },
      ],
    }),
  response: z
    .object({ goal: GoalSchema })
    .meta({
      description: 'Wraps the Goal response under the `goal` key.',
      examples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1TagsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z
    .object({ tag: TagRequestSchema })
    .meta({
      description: 'Wraps the TagRequest request under the tag key.',
      examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
    }),
  response: z
    .object({ tag: TagSchema })
    .meta({
      description: 'Wraps the Tag response under the `tag` key.',
      examples: [
        {
          tag: {
            color: '#3B82F6',
            created_at: '2021-01-01T00:00:00Z',
            description: 'Billing-related workflows',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const deleteV1TagsNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const postV1SourcesKeyRehearseHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: SourceRehearseRequestSchema,
  response: SourceRehearseResponseSchema,
})

export const getV1SchemasHandler = defineHandler({
  query: z.object({
    item_type: z.string().exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(ItemSchemaSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of ItemSchema. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              item_id: 'accounts',
              item_type: 'object',
              properties: [
                {
                  description: "The user's current billing plan.",
                  item_type: null,
                  key: 'plan',
                  preview_text: 'Enterprise',
                  type: 'string',
                  visible: true,
                },
              ],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1ChannelGroupsHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(ChannelGroupSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of ChannelGroup. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              channel_rules: [
                {
                  channel: {
                    archived_at: null,
                    created_at: '2021-01-01T00:00:00Z',
                    custom_icon_url: null,
                    id: '01234567-89ab-cdef-0123-456789abcdef',
                    key: 'my-sendgrid-channel',
                    name: 'My Sendgrid Channel',
                    provider: 'sendgrid',
                    type: 'email',
                    updated_at: '2021-01-01T00:00:00Z',
                    visible_in: ['workflow', 'broadcast'],
                  },
                  created_at: '2021-01-01T00:00:00Z',
                  index: 0,
                  rule_type: 'always',
                  updated_at: '2021-01-01T00:00:00Z',
                },
              ],
              channel_type: 'push',
              created_at: '2021-01-01T00:00:00Z',
              key: 'push-group',
              name: 'Push Notification Group',
              operator: 'any',
              source: 'user',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1PartialsPartialKeyHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: PartialSchema,
})

export const putV1PartialsPartialKeyHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ partial: PartialRequestSchema })
    .meta({
      description: 'Wraps the PartialRequest request under the partial key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            name: 'My Partial',
            type: 'html',
            visual_block_enabled: true,
          },
        },
      ],
    }),
  response: z
    .object({ partial: PartialSchema })
    .meta({
      description: 'Wraps the Partial response under the `partial` key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
})

export const deleteV1PartialsPartialKeyHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a partial.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1VariablesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    type: z.enum(['public', 'secret']).exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(VariableSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Variable. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              description: 'This is a description of my variable.',
              environment_values: { development: 'dev_value', production: 'prod_value' },
              inserted_at: '2021-01-01T00:00:00Z',
              key: 'my_variable',
              type: 'public',
              updated_at: '2021-01-01T00:00:00Z',
              value: 'my_value',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1GuidesGuideKeyHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: GuideSchema,
})

export const putV1GuidesGuideKeyHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ guide: GuideRequestSchema })
    .meta({
      description: 'Wraps the GuideRequest request under the guide key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            channel_key: 'in-app-guide',
            description: 'A guide to help users get started with the application',
            name: 'Getting Started Guide',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
          },
        },
      ],
    }),
  response: z
    .object({ guide: GuideSchema })
    .meta({
      description: 'Wraps the Guide response under the `guide` key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
})

export const deleteV1GuidesGuideKeyHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a guide.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1SourcesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  response: SourceSchema,
})

export const putV1SourcesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ source: SourceRequestSchema })
    .meta({
      description: 'Wraps the SourceRequest request under the source key.',
      examples: [
        {
          source: {
            custom_image_url: null,
            description: 'Receives events over HTTP.',
            environment_settings: {
              development: {
                mappings: [],
                settings: {
                  enforce_verification: false,
                  event_type_path: 'body.event',
                  idempotency_key_path: 'body.messageId',
                  preprocess_script: { language: 'javascript', source: 'return event;' },
                  timestamp_path: 'body.timestamp',
                },
              },
            },
            name: 'Universal HTTP Source',
          },
        },
      ],
    }),
  response: z
    .object({ source: SourceSchema })
    .meta({
      description: 'Wraps the Source response under the `source` key.',
      examples: [
        {
          source: {
            created_at: '2021-01-01T00:00:00Z',
            custom_image_url: null,
            description: 'Receives events from Segment.',
            environment_settings: {
              development: {
                mappings: [],
                settings: {
                  endpoint: 'https://api.knock.app/integrations/receive/src_123',
                  enforce_idempotency: true,
                  enforce_verification: false,
                  event_type_path: 'body.event',
                  handle_identifies: true,
                  idempotency_key_path: 'body.messageId',
                  preprocess_script: { language: 'javascript', source: 'return event;' },
                  timestamp_path: 'body.timestamp',
                },
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
            key: 'segment-source',
            name: 'Segment Source',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const deleteV1SourcesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
})

export const putV1ReusableRequestsReusableRequestKeyValidateHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ reusable_request: ReusableRequestRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
      examples: [
        {
          reusable_request: {
            description: 'Loads a user from the API.',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            type: 'http_fetch',
          },
        },
      ],
    }),
  response: z
    .object({ reusable_request: ReusableRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      examples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1CommitsIdPromoteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z
    .object({ commit: CommitSchema, promote_group: PromoteGroupSchema })
    .meta({
      description: 'Wraps the Commit response under the `commit` key.',
      examples: [
        {
          commit: {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
          promote_group: {
            actor: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_count: 3,
            created_at: '2021-01-01T00:00:00Z',
            id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
            source: 'development',
            source_type: 'environment',
            to_environment: 'production',
          },
        },
      ],
    }),
})

export const getV1HeadlessAccountsStatusHandler = defineHandler({
  response: HeadlessAccountStatusSchema,
})

export const putV1MessageTypesMessageTypeKeyValidateHandler = defineHandler({
  param: z.object({ message_type_key: z.string().meta({ examples: ['email'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ message_type: MessageTypeRequestSchema })
    .meta({
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
      examples: [
        {
          message_type: {
            description: 'This is a message type',
            name: 'My Message Type',
            preview: '<div>Hello, world!</div>',
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  response: z
    .object({ message_type: MessageTypeSchema })
    .meta({
      description: 'Wraps the MessageType response under the `message_type` key.',
      examples: [
        {
          message_type: {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
})

export const putV1WorkflowsWorkflowKeyUnarchiveHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z.object({ workflow: WorkflowSchema }).meta({
    description: 'Wraps the Workflow response under the `workflow` key.',
    examples: [
      {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  }),
})

export const getV1ChannelsHandler = defineHandler({
  query: z.object({
    id: z.uuid().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('environment_settings')),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(ChannelSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Channel. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              custom_icon_url: null,
              id: '01234567-89ab-cdef-0123-456789abcdef',
              key: 'my-sendgrid-channel',
              name: 'My Sendgrid Channel',
              provider: 'sendgrid',
              type: 'email',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: z.object({ environment_slug: z.string().meta({ examples: ['development'] }) }),
  response: EnvironmentSchema,
})

export const putV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: z.object({ environment_slug: z.string().meta({ examples: ['staging'] }) }),
  json: UpdateEnvironmentRequestSchema,
  response: EnvironmentSchema,
})

export const deleteV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: z.object({ environment_slug: z.string().meta({ examples: ['staging'] }) }),
})

export const getV1PartialsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(PartialSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Partial. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              content: '<p>Hello, world!</p>',
              description: 'This is a test partial',
              environment: 'development',
              icon_name: 'icon-name',
              input_schema: [
                {
                  key: 'text_field',
                  label: 'My text field',
                  settings: {
                    description: 'A description of the text field',
                    max_length: 100,
                    min_length: 10,
                    required: true,
                  },
                  type: 'text',
                },
              ],
              inserted_at: '2021-01-01T00:00:00Z',
              key: 'my-partial',
              name: 'My Partial',
              type: 'html',
              updated_at: '2021-01-01T00:00:00Z',
              valid: true,
              visual_block_enabled: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1ChannelProvidersProviderIdHandler = defineHandler({
  param: z.object({ provider_id: z.string() }),
  response: ChannelProviderSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeySettingsHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: WarehouseSyncSettingsRequestSchema,
  response: z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
})

export const getV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: z.object({ message_type_key: z.string().meta({ examples: ['email'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: MessageTypeSchema,
})

export const putV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: z.object({ message_type_key: z.string().meta({ examples: ['email'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ message_type: MessageTypeRequestSchema })
    .meta({
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
      examples: [
        {
          message_type: {
            description: 'This is a message type',
            name: 'My Message Type',
            preview: '<div>Hello, world!</div>',
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  response: z
    .object({ message_type: MessageTypeSchema })
    .meta({
      description: 'Wraps the MessageType response under the `message_type` key.',
      examples: [
        {
          message_type: {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
})

export const getV1MembersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MemberSchema,
})

export const deleteV1MembersIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getV1AudiencesAudienceKeyHandler = defineHandler({
  param: z.object({ audience_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: AudienceSchema,
})

export const putV1AudiencesAudienceKeyHandler = defineHandler({
  param: z.object({ audience_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ audience: AudienceRequestSchema })
    .meta({
      description: 'Wraps the AudienceRequest request under the audience key.',
      examples: [
        {
          audience: {
            description: 'Users on the premium plan',
            name: 'Premium users',
            segments: [
              {
                conditions: [
                  { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                ],
              },
            ],
            type: 'dynamic',
          },
        },
      ],
    }),
  response: z
    .object({ audience: AudienceSchema })
    .meta({
      description: 'Wraps the Audience response under the `audience` key.',
      examples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
})

export const deleteV1AudiencesAudienceKeyHandler = defineHandler({
  param: z.object({ audience_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving an audience.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1WebhooksHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    event_type: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(WebhookSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Webhook. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              active: true,
              created_at: '2021-01-01T00:00:00Z',
              description: 'My webhook endpoint',
              event_types: ['message.sent', 'message.delivered'],
              id: '01234567-89ab-cdef-0123-456789abcdef',
              updated_at: '2021-01-01T00:00:00Z',
              url: 'https://example.com/webhooks',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1WebhooksHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z
    .object({ webhook: WebhookRequestSchema })
    .meta({
      description: 'Wraps the WebhookRequest request under the webhook key.',
      examples: [
        {
          webhook: {
            active: true,
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  response: z
    .object({ webhook: WebhookSchema })
    .meta({
      description: 'Wraps the Webhook response under the `webhook` key.',
      examples: [
        {
          webhook: {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
})

export const putV1PartialsPartialKeyDiscardHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ partial: PartialSchema })
    .meta({
      description: 'Wraps the Partial response under the `partial` key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
})

export const getV1PreferenceCenterHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      config: z
        .object({})
        .meta({ description: 'The preference center configuration document.' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the preference center is enabled for recipients.' })
        .exactOptional(),
    })
    .meta({
      description: 'The preference center configuration for a single environment.',
      examples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
})

export const putV1PreferenceCenterHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z
    .object({
      config: z.object({}).meta({ description: 'The preference center configuration document.' }),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the preference center is enabled for recipients.' })
        .exactOptional(),
    })
    .meta({
      description: 'A preference center configuration payload.',
      examples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
  response: z
    .object({
      config: z
        .object({})
        .meta({ description: 'The preference center configuration document.' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the preference center is enabled for recipients.' })
        .exactOptional(),
    })
    .meta({
      description: 'The preference center configuration for a single environment.',
      examples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
})

export const putV1CommitsIdRevertHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ commit: CommitSchema })
    .meta({
      description: 'The response from reverting a commit, with the new commit under `commit`.',
      examples: [
        {
          commit: {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
        },
      ],
    }),
})

export const getV1CommitsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    promoted: z.stringbool().exactOptional(),
    resource_type: z
      .union([
        z.enum([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
          ),
        ),
      ])
      .exactOptional(),
    resource_id: z.string().exactOptional(),
    promote_group_id: z.uuid().exactOptional(),
    promoted_from_environment: z.string().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(CommitSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Commit. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              author: { email: 'john.doe@example.com', name: 'John Doe' },
              commit_message: 'This is a commit message',
              created_at: '2021-01-01T00:00:00Z',
              environment: 'development',
              id: '123e4567-e89b-12d3-a456-426614174000',
              promote_group_id: null,
              promoted_from_commit_id: null,
              resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const putV1CommitsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
    resource_type: z
      .union([
        z.enum([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
          ),
        ),
      ])
      .exactOptional(),
    resource_id: z.string().exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the commit operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from committing all changes.',
      examples: [{ result: 'success' }],
    }),
})

export const postV1HeadlessAccountsClaimHandler = defineHandler({
  json: HeadlessAccountClaimRequestSchema,
  response: HeadlessAccountClaimSchema,
})

export const getV1WarehousesWarehouseKeyHandler = defineHandler({
  param: z.object({ warehouse_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: WarehouseSchema,
})

export const getV1BillingSummaryHandler = defineHandler({ response: BillingSummarySchema })

export const getV1WarehouseSyncsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(WarehouseSyncSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of WarehouseSync. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              change_tracking: { last_modified_column: 'updated_at' },
              created_at: '2026-10-01T12:00:00Z',
              description: 'Syncs users from the analytics warehouse',
              enabled: true,
              environment: 'development',
              frequency_minutes: 60,
              has_unpublished_changes: false,
              key: 'users',
              last_failure: null,
              last_published_at: '2026-11-01T12:00:00Z',
              mappings: [
                { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                { on_null: 'preserve', source_column: 'name', target_field: 'name' },
              ],
              name: 'Users',
              primary_key_column: 'id',
              publish_error: null,
              sha: 'abc123def456',
              source: {
                mode: 'sql',
                query: 'SELECT id, email, name, updated_at FROM analytics.users',
              },
              status: 'live',
              target: null,
              target_type: 'user',
              updated_at: '2026-11-01T12:00:00Z',
              version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
              warehouse_key: 'analytics',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1SchemasItemTypeHandler = defineHandler({
  param: z.object({ item_type: z.string() }),
  query: z.object({
    collection: z.string().exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const putV1SchemasItemTypeHandler = defineHandler({
  param: z.object({ item_type: z.string() }),
  query: z.object({
    collection: z.string().exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z.object({}),
  response: z.object({}),
})

export const putV1BroadcastsBroadcastKeyCancelHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ broadcast: BroadcastSchema })
    .meta({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      examples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const getV1ReusableRequestsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(ReusableRequestSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of ReusableRequest. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              created_at: '2021-01-01T00:00:00Z',
              description: 'Loads a user from the API.',
              environment: 'development',
              key: 'fetch-user',
              name: 'Fetch user',
              settings: {
                body: null,
                headers: [{ key: 'X-API-Key', value: '1234567890' }],
                method: 'get',
                query_params: [{ key: 'key', value: 'value' }],
                response_path: null,
                signing_key: null,
                url: 'https://example.com',
              },
              sha: 'abc123',
              type: 'http_fetch',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: z.object({ environment_slug: z.string().meta({ examples: ['production'] }) }),
  response: EnvironmentDefaultsSchema,
})

export const putV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: z.object({ environment_slug: z.string().meta({ examples: ['production'] }) }),
  json: UpsertEnvironmentDefaultsRequestSchema,
  response: EnvironmentDefaultsSchema,
})

export const getV1BranchesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(BranchSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Branch. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              created_at: '2022-10-31T19:59:03Z',
              deleted_at: null,
              last_commit_at: '2022-10-31T19:59:03Z',
              slug: 'feature-branch',
              updated_at: '2022-10-31T19:59:03Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const putV1PartialsPartialKeyUnarchiveHandler = defineHandler({
  param: z.object({ partial_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({ partial: PartialSchema })
    .meta({
      description: 'Wraps the Partial response under the `partial` key.',
      examples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
})

export const getV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: ReusableRequestSchema,
})

export const putV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ reusable_request: ReusableRequestRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
      examples: [
        {
          reusable_request: {
            description: 'Loads a user from the API.',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            type: 'http_fetch',
          },
        },
      ],
    }),
  response: z
    .object({ reusable_request: ReusableRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      examples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const deleteV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a reusable request.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1PreferenceCategoriesHandler = defineHandler({
  response: PreferenceCategoriesResponseSchema,
})

export const getV1AuditLogsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    action: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    actor_id: z
      .union([
        z.uuid(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      ])
      .exactOptional(),
    resource_type: z
      .union([
        z.enum([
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
        ]),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
            ]),
          ),
        ),
      ])
      .exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(AuditLogSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              action: 'workflow.updated',
              actor: {
                email: 'ada@example.com',
                id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
                name: 'Ada Lovelace',
              },
              agent_session_id: null,
              environment: 'development',
              id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
              inserted_at: '2026-10-15T18:04:00Z',
              ip_address: '203.0.113.10',
              location: { city: 'New York', country_code: 'US', region_code: 'NY' },
              project_id: '11111111-2222-3333-4444-555555555555',
              request_id: 'req_01HZX',
              request_source: 'dashboard',
              resource: {
                id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
                identifier: 'welcome',
                type: 'workflow',
              },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: z.object({ email_layout_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: EmailLayoutSchema,
})

export const putV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: z.object({ email_layout_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
    allow_empty: z.stringbool().exactOptional(),
  }),
  json: z
    .object({ email_layout: EmailLayoutRequestSchema })
    .meta({
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
      examples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            name: 'Transactional',
            text_layout: 'Hello, world!',
          },
        },
      ],
    }),
  response: z
    .object({ email_layout: EmailLayoutSchema })
    .meta({
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
      examples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: z.object({
    goal_key: z.string(),
    resource_type: z.enum(['workflow', 'guide', 'broadcast']),
    resource_key: z.string(),
  }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z
    .object({ attachment: GoalAttachmentRequestSchema })
    .meta({
      description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
      examples: [{ attachment: { attribution_window_days: 7 } }],
    }),
  response: z
    .object({ attachment: GoalResourceAttachmentSchema })
    .meta({
      description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
      examples: [
        {
          attachment: {
            attribution_window_days: 7,
            goal_key: 'trial-conversion',
            resource_key: 'trial-onboarding',
            resource_type: 'workflow',
          },
        },
      ],
    }),
})

export const deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: z.object({
    goal_key: z.string(),
    resource_type: z.enum(['workflow', 'guide', 'broadcast']),
    resource_key: z.string(),
  }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the detach operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from detaching a goal.',
      examples: [{ result: 'success' }],
    }),
})

export const putV1BroadcastsBroadcastKeyRunHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: BroadcastRunRequestSchema,
  response: BroadcastRunResponseSchema,
})

export const postV1PartialsPreviewHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: PreviewPartialRequestSchema,
  response: PreviewPartialResponseSchema,
})

export const postV1AssetsUploadsHandler = defineHandler({
  json: AssetUploadRequestSchema,
  response: AssetUploadSchema,
})

export const getV1WarehousesHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(WarehouseSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of Warehouse. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              connection_error: null,
              connection_settings: {
                database: 'ANALYTICS',
                host: 'acme.snowflakecomputing.com',
                port: 443,
                username: 'KNOCK',
              },
              connection_status: 'connected',
              created_at: '2026-10-01T12:00:00Z',
              key: 'analytics',
              last_tested_at: '2026-11-01T12:00:00Z',
              name: 'Analytics',
              type: 'snowflake',
              updated_at: '2026-11-01T12:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const putV1EmailLayoutsEmailLayoutKeyValidateHandler = defineHandler({
  param: z.object({ email_layout_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ email_layout: EmailLayoutRequestSchema })
    .meta({
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
      examples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            name: 'Transactional',
            text_layout: 'Hello, world!',
          },
        },
      ],
    }),
  response: z
    .object({ email_layout: EmailLayoutSchema })
    .meta({
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
      examples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1ReusableRequestsReusableRequestKeyUnarchiveHandler = defineHandler({
  param: z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({ reusable_request: ReusableRequestSchema })
    .meta({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      examples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const getV1MembersHandler = defineHandler({
  query: z.object({
    role: z.string().exactOptional(),
    email: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(MemberSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Member. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              created_at: '2024-01-15T10:30:00Z',
              id: 'd4b8e8e0-1234-5678-9abc-def012345678',
              role: 'admin',
              updated_at: '2024-06-20T14:45:00Z',
              user: {
                avatar_url: 'https://www.gravatar.com/avatar/abc123',
                created_at: '2024-01-10T08:00:00Z',
                email: 'jane@example.com',
                id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
                name: 'Jane Doe',
                updated_at: '2024-06-18T12:00:00Z',
              },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateHandler = defineHandler({
  param: z.object({ workflow_key: z.string(), step_ref: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: PreviewWorkflowTemplateRequestSchema,
  response: PreviewWorkflowTemplateResponseSchema,
})

export const putV1TranslationsLocaleCodeValidateHandler = defineHandler({
  param: z.object({ locale_code: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ translation: TranslationRequestSchema })
    .meta({
      description: 'Wraps the TranslationRequest request under the translation key.',
      examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
    }),
  response: z
    .object({ translation: TranslationSchema })
    .meta({
      description: 'Wraps the Translation response under the `translation` key.',
      examples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const getV1WarehouseSyncsWarehouseSyncKeyRunsHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(WarehouseSyncRunSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              ended_at: '2026-11-01T12:02:30Z',
              error: null,
              id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
              load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
              records_errored: 0,
              records_processed: 1200,
              rows_applied: 1200,
              rows_failed: 0,
              started_at: '2026-11-01T12:00:05Z',
              status: 'completed',
              submitted_at: '2026-11-01T12:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const putV1PreferenceCategoriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z
    .object({ preference_category: PreferenceCategorySchema })
    .meta({
      description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
      examples: [
        {
          preference_category: {
            created_at: '2021-01-01T00:00:00Z',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const deleteV1PreferenceCategoriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const putV1BranchesBranchSlugRebaseHandler = defineHandler({
  param: z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: BranchSchema,
})

export const getV1BroadcastsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(BroadcastSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of Broadcast. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              categories: ['marketing', 'promotions'],
              created_at: '2022-12-16T19:07:50.027113Z',
              description: 'Holiday promotion broadcast for December',
              environment: 'development',
              key: 'december-promotion',
              name: 'December Promotion',
              scheduled_at: null,
              sent_at: null,
              settings: { is_commercial: true, override_preferences: false },
              sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
              status: 'draft',
              steps: [
                {
                  channel_key: 'in-app-feed',
                  description: 'Main in-app feed',
                  name: 'In-app step',
                  ref: 'in_app_feed_1',
                  template: {
                    action_url: '{{ vars.app_url }}',
                    markdown_body: 'Hello **{{ recipient.name }}**',
                  },
                  type: 'channel',
                },
              ],
              tags: ['in-review'],
              target_audience_key: 'premium-users',
              updated_at: '2023-02-08T22:15:19.846681Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1WorkflowsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(WorkflowSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description: 'A paginated list of Workflow. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              active: false,
              categories: ['marketing', 'black-friday'],
              conditions: {
                all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
              },
              created_at: '2022-12-16T19:07:50.027113Z',
              description: 'This is a dummy workflow for demo purposes.',
              environment: 'development',
              key: 'december-16-demo',
              name: 'december-16-demo',
              settings: { override_preferences: true },
              sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
              steps: [
                {
                  channel_key: 'in-app-feed',
                  channel_type: 'in_app_feed',
                  description: 'Main in-app feed',
                  name: 'In-app step',
                  ref: 'in_app_feed_1',
                  template: {
                    action_url: '{{ data.onboarding_url }}',
                    markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                  },
                  type: 'channel',
                },
                {
                  ref: 'delay_1',
                  settings: { delay_for: { unit: 'hours', value: 1 } },
                  type: 'delay',
                },
                {
                  channel_key: 'postmark',
                  channel_type: 'email',
                  ref: 'email_1',
                  template: {
                    html_body:
                      "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                    settings: { layout_key: 'default' },
                    subject: 'Welcome to {{ vars.app_name }}!',
                  },
                  type: 'channel',
                },
              ],
              tags: ['onboarding', 'growth'],
              trigger_data_json_schema: {
                properties: { onboarding_url: { type: 'string' } },
                required: ['onboarding_url'],
                type: 'object',
              },
              trigger_events: [
                {
                  audience_action_type: 'member_added',
                  audience_key: 'pro-users',
                  type: 'audience',
                },
              ],
              trigger_frequency: 'every_trigger',
              updated_at: '2023-02-08T22:15:19.846681Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const putV1WorkflowsWorkflowKeyDiscardHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z.object({ workflow: WorkflowSchema }).meta({
    description: 'Wraps the Workflow response under the `workflow` key.',
    examples: [
      {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  }),
})

export const putV1GuidesGuideKeyValidateHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ guide: GuideRequestSchema })
    .meta({
      description: 'Wraps the GuideRequest request under the guide key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            channel_key: 'in-app-guide',
            description: 'A guide to help users get started with the application',
            name: 'Getting Started Guide',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
          },
        },
      ],
    }),
  response: z
    .object({ guide: GuideSchema })
    .meta({
      description: 'Wraps the Guide response under the `guide` key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1WorkflowsWorkflowKeyRunHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: RunWorkflowRequestSchema,
  response: RunWorkflowResponseSchema,
})

export const putV1BroadcastsBroadcastKeySendHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: BroadcastSendRequestSchema,
  response: z
    .object({ broadcast: BroadcastSchema })
    .meta({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      examples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1GuidesGuideKeyDiscardHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  response: z
    .object({ guide: GuideSchema })
    .meta({
      description: 'Wraps the Guide response under the `guide` key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1BroadcastsBroadcastKeyValidateHandler = defineHandler({
  param: z.object({ broadcast_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ broadcast: BroadcastRequestSchema })
    .meta({
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
      examples: [
        {
          broadcast: {
            categories: ['announcement'],
            description: 'A broadcast to all users',
            name: 'My Broadcast',
            settings: { is_commercial: true, override_preferences: false },
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'all-users',
          },
        },
      ],
    }),
  response: z
    .object({ broadcast: BroadcastSchema })
    .meta({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      examples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1GuidesGuideKeyUnarchiveHandler = defineHandler({
  param: z.object({ guide_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({ guide: GuideSchema })
    .meta({
      description: 'Wraps the Guide response under the `guide` key.',
      examples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
})

export const putV1SchemasItemTypeValidateHandler = defineHandler({
  param: z.object({ item_type: z.string() }),
  query: z.object({
    collection: z.string().exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z.object({}),
  response: z.object({}),
})

export const getV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: z.object({ channel_group_key: z.string() }),
  response: ChannelGroupSchema,
})

export const putV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: z.object({ channel_group_key: z.string() }),
  json: z
    .object({ channel_group: ChannelGroupRequestSchema })
    .meta({
      description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
      examples: [
        {
          channel_group: {
            channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
            channel_type: 'push',
            name: 'Push Notification Group',
            operator: 'any',
          },
        },
      ],
    }),
  response: z
    .object({ channel_group: ChannelGroupSchema })
    .meta({
      description: 'Wraps the ChannelGroup response under the `channel_group` key.',
      examples: [
        {
          channel_group: {
            channel_rules: [
              {
                channel: {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  custom_icon_url: null,
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  key: 'my-sendgrid-channel',
                  name: 'My Sendgrid Channel',
                  provider: 'sendgrid',
                  type: 'email',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
                created_at: '2021-01-01T00:00:00Z',
                index: 0,
                rule_type: 'always',
                updated_at: '2021-01-01T00:00:00Z',
              },
            ],
            channel_type: 'push',
            created_at: '2021-01-01T00:00:00Z',
            key: 'push-group',
            name: 'Push Notification Group',
            operator: 'any',
            source: 'user',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        },
      ],
    }),
})

export const deleteV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: z.object({ channel_group_key: z.string() }),
})

export const getV1SourcesKeyEventsHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: SourceEventsResponseSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeyValidateHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
    description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
  response: z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
    description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
})

export const getV1SourceProvidersHandler = defineHandler({
  response: SourceProvidersResponseSchema,
})

export const putV1AudiencesAudienceKeyValidateHandler = defineHandler({
  param: z.object({ audience_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({ audience: AudienceRequestSchema })
    .meta({
      description: 'Wraps the AudienceRequest request under the audience key.',
      examples: [
        {
          audience: {
            description: 'Users on the premium plan',
            name: 'Premium users',
            segments: [
              {
                conditions: [
                  { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                ],
              },
            ],
            type: 'dynamic',
          },
        },
      ],
    }),
  response: z
    .object({ audience: AudienceSchema })
    .meta({
      description: 'Wraps the Audience response under the `audience` key.',
      examples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
})

export const getV1TagsHandler = defineHandler({ response: TagsResponseSchema })

export const putV1PreferenceCenterResetHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      config: z
        .object({})
        .meta({ description: 'The preference center configuration document.' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the preference center is enabled for recipients.' })
        .exactOptional(),
    })
    .meta({
      description: 'The preference center configuration for a single environment.',
      examples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
})

export const postV1ApiKeysExchangeHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    type: z.enum(['secret', 'public']).default('secret').exactOptional(),
  }),
  response: z
    .object({
      api_key: z
        .string()
        .meta({
          description: 'The API key exchanged from the service token, of the requested `type`.',
        }),
    })
    .meta({
      description: 'Returns an API key that can be used to make requests to the public API.',
      examples: [{ api_key: 'sk_1234567890' }],
    }),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: WebhookSchema,
})

export const putV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z
    .object({ webhook: WebhookRequestSchema })
    .meta({
      description: 'Wraps the WebhookRequest request under the webhook key.',
      examples: [
        {
          webhook: {
            active: true,
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  response: z
    .object({ webhook: WebhookSchema })
    .meta({
      description: 'Wraps the Webhook response under the `webhook` key.',
      examples: [
        {
          webhook: {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      result: z
        .string()
        .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
    })
    .meta({
      description: 'The response from archiving a webhook.',
      examples: [{ result: 'success' }],
    }),
})

export const getV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
  }),
  response: WarehouseSyncSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: z.object({ warehouse_sync_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    commit: z.stringbool().exactOptional(),
    commit_message: z.string().exactOptional(),
  }),
  json: z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
    description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
  response: z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    examples: [
      {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
    ],
  }),
})

export const postV1GoalsGoalKeyCloneHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  json: z
    .object({ clone: CloneGoalRequestSchema })
    .meta({
      description: 'Wraps the CloneGoalRequest request under the clone key.',
      examples: [
        {
          clone: {
            environment: 'production',
            key: 'trial-conversion-copy',
            name: 'Trial Conversion Copy',
          },
        },
      ],
    }),
  response: z
    .object({ goal: GoalSchema })
    .meta({
      description: 'Wraps the Goal response under the `goal` key.',
      examples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
})

export const putV1WorkflowsWorkflowKeyActivateHandler = defineHandler({
  param: z.object({ workflow_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
  }),
  json: z
    .object({
      status: z
        .boolean()
        .meta({
          description:
            'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
          examples: [true],
        }),
    })
    .meta({ examples: [{ status: true }] }),
  response: z.object({ workflow: WorkflowSchema }).meta({
    description: 'Wraps the Workflow response under the `workflow` key.',
    examples: [
      {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
    ],
  }),
})

export const getV1ChannelsChannelKeyHandler = defineHandler({
  param: z.object({ channel_key: z.string() }),
  response: ChannelSchema,
})

export const getV1EmailLayoutsHandler = defineHandler({
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    branch: z
      .string()
      .meta({ examples: ['feature-branch'] })
      .exactOptional(),
    annotate: z.stringbool().exactOptional(),
    hide_uncommitted_changes: z.stringbool().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      entries: z.array(EmailLayoutSchema).meta({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    })
    .meta({
      description:
        'A paginated list of EmailLayout. Contains a list of entries and page information.',
      examples: [
        {
          entries: [
            {
              branding_overrides: {
                dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                dark_primary_color: '#1A1A2E',
                dark_primary_color_contrast: '#FFFFFF',
                primary_color: '#4F46E5',
                primary_color_contrast: '#FFFFFF',
              },
              created_at: '2021-01-01T00:00:00Z',
              environment: 'development',
              footer_links: [{ text: 'Example', url: 'http://example.com' }],
              html_layout: '<html><body>Hello, world!</body></html>',
              key: 'transactional',
              name: 'Transactional',
              sha: '1234567890',
              text_layout: 'Hello, world!',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
})

export const getV1SourceProvidersKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'branding',
            'default_action_mappings',
            'example_payloads',
            'preprocessing_script',
            'static_fields',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: SourceProviderResponseSchema,
})

export const getV1BranchesBranchSlugHandler = defineHandler({
  param: z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: BranchSchema,
})

export const postV1BranchesBranchSlugHandler = defineHandler({
  param: z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: BranchSchema,
})

export const deleteV1BranchesBranchSlugHandler = defineHandler({
  param: z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
})

export const getV1SourcesKeyLogsHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
    date: z.string().exactOptional(),
    starting_at: z.iso.datetime({ offset: true }).exactOptional(),
    ending_at: z.iso.datetime({ offset: true }).exactOptional(),
    event: z.string().exactOptional(),
    id: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('actions')),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SourceLogsResponseSchema,
})

export const getV1GoalsGoalKeyAttachmentsHandler = defineHandler({
  param: z.object({ goal_key: z.string() }),
  query: z.object({
    environment: z
      .string()
      .meta({ examples: ['development'] })
      .exactOptional(),
  }),
  response: z
    .object({
      attachments: z
        .array(GoalResourceAttachmentSchema)
        .meta({ description: "The goal's attachments in the environment." }),
    })
    .meta({
      description: "The goal's attachments in the environment.",
      examples: [
        {
          attachments: [
            {
              attribution_window_days: 7,
              goal_key: 'trial-conversion',
              resource_key: 'trial-onboarding',
              resource_type: 'workflow',
            },
          ],
        },
      ],
    }),
})
