import { Type, type Static } from 'typebox'

export const InAppFeedChannelSettingsSchema = Type.Object(
  {
    link_tracking: Type.Optional(
      Type.Boolean({
        description: 'Whether to track link clicks on in-app feed notifications.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'InAppFeedChannelSettings',
    description:
      'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ link_tracking: true }],
  },
)

export type InAppFeedChannelSettings = Static<typeof InAppFeedChannelSettingsSchema>

export const TranslationSchema = Type.Object(
  {
    content: Type.String({
      description:
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
    }),
    format: Type.Union([Type.Literal('json'), Type.Literal('po')], {
      description:
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the translation was created.',
    }),
    locale_code: Type.String({ description: 'The locale code for the translation object.' }),
    namespace: Type.String({
      description:
        'An optional namespace for the translation to help categorize your translations.',
    }),
    tenant: Type.Optional(
      Type.String({
        description: 'An optional tenant identifier to scope the translation to a specific tenant.',
      }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the translation was last updated.',
    }),
  },
  {
    ref: 'Translation',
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
  },
)

export type Translation = Static<typeof TranslationSchema>

export const FeedbackSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the feedback was received.',
    }),
    id: Type.String({ format: 'uuid', description: 'The unique identifier of the feedback.' }),
  },
  {
    ref: 'Feedback',
    description: 'Feedback received by Knock.',
    examples: [{ created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' }],
  },
)

export type Feedback = Static<typeof FeedbackSchema>

export const SourceProvidersResponseSchema = Type.Object(
  {
    entries: Type.Array(
      Type.Object(
        {
          key: Type.String({ description: 'Provider key.' }),
          provider: Type.Object(
            {
              description: Type.String({ description: 'Provider display description.' }),
              name: Type.String({ description: 'Provider display name.' }),
            },
            { description: 'Provider display metadata.' },
          ),
          version: Type.String({ description: 'Provider version.' }),
        },
        { description: 'A source provider summary.' },
      ),
      { description: 'Source providers.' },
    ),
  },
  {
    ref: 'SourceProvidersResponse',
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
  },
)

export type SourceProvidersResponse = Static<typeof SourceProvidersResponseSchema>

export const SmsChannelSettingsSchema = Type.Object(
  {
    link_tracking: Type.Optional(
      Type.Boolean({
        description: 'Whether to track link clicks on SMS notifications.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'SmsChannelSettings',
    description:
      'SMS channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ link_tracking: true }],
  },
)

export type SmsChannelSettings = Static<typeof SmsChannelSettingsSchema>

export const AssetSchema = Type.Object(
  {
    asset_type: Type.String({ description: 'The type of asset.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when this asset was created.',
    }),
    filename: Type.Optional(
      Type.Union([
        Type.String({ description: 'The human-readable filename for this asset.' }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ format: 'uuid', description: 'The unique ID for this asset.' }),
    mime_type: Type.String({ description: 'The MIME type for this asset.' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when this asset was last updated.',
    }),
    url: Type.String({ description: 'The public URL for this asset.' }),
  },
  {
    ref: 'Asset',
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
  },
)

export type Asset = Static<typeof AssetSchema>

export const PageInfoSchema = Type.Object(
  {
    after: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
        }),
        Type.Null(),
      ]),
    ),
    before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
        }),
        Type.Null(),
      ]),
    ),
    page_size: Type.Integer({ description: 'The number of entries to fetch per-page.' }),
  },
  {
    ref: 'PageInfo',
    description: 'The information about a paginated result.',
    examples: [{ after: null, before: null, page_size: 25 }],
  },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const PaginatedAssetResponseSchema = Type.Object(
  {
    entries: Type.Array(AssetSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedAssetResponse',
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
  },
)

export type PaginatedAssetResponse = Static<typeof PaginatedAssetResponseSchema>

export const ConditionSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
          examples: ['some_property'],
        }),
        Type.Null(),
      ]),
    ),
    operator: Type.Union(
      [
        Type.Literal('equal_to'),
        Type.Literal('not_equal_to'),
        Type.Literal('greater_than'),
        Type.Literal('less_than'),
        Type.Literal('greater_than_or_equal_to'),
        Type.Literal('less_than_or_equal_to'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('contains_all'),
        Type.Literal('not_contains_all'),
        Type.Literal('is_timestamp_before'),
        Type.Literal('is_timestamp_on_or_after'),
        Type.Literal('is_timestamp_between'),
        Type.Literal('is_between'),
        Type.Literal('empty'),
        Type.Literal('not_empty'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('is_timestamp'),
        Type.Literal('is_timestamp_before_now'),
        Type.Literal('is_timestamp_on_or_after_now'),
        Type.Literal('is_audience_member'),
        Type.Literal('is_not_audience_member'),
      ],
      {
        description: 'The operator to use in the evaluation of the condition.',
        examples: ['equal_to'],
      },
    ),
    variable: Type.String({
      description:
        'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
      examples: ['recipient.property'],
    }),
  },
  {
    ref: 'Condition',
    description: 'A condition to be evaluated.',
    examples: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
  },
)

export type Condition = Static<typeof ConditionSchema>

export const ConditionGroupAllMatchSchema = Type.Object(
  { all: Type.Optional(Type.Array(ConditionSchema, { description: 'A list of conditions.' })) },
  {
    ref: 'ConditionGroupAllMatch',
    description: 'A group of conditions that must all be met.',
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  },
)

export type ConditionGroupAllMatch = Static<typeof ConditionGroupAllMatchSchema>

export const ConditionGroupAnyMatchSchema = Type.Object(
  {
    any: Type.Optional(
      Type.Array(Type.Union([ConditionSchema, ConditionGroupAllMatchSchema]), {
        description: 'An array of conditions or nested condition groups to evaluate.',
      }),
    ),
  },
  {
    ref: 'ConditionGroupAnyMatch',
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
  },
)

export type ConditionGroupAnyMatch = Static<typeof ConditionGroupAnyMatchSchema>

export const ConditionGroupSchema = Type.Union(
  [ConditionGroupAllMatchSchema, ConditionGroupAnyMatchSchema],
  {
    ref: 'ConditionGroup',
    description: 'A group of conditions to be evaluated.',
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  },
)

export type ConditionGroup = Static<typeof ConditionGroupSchema>

export const ReusableRequestSettingsSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the request. Only used for POST or PUT requests.',
          examples: ['{"key": "value"}'],
        }),
        Type.Null(),
      ]),
    ),
    data_input_schema: Type.Optional(
      Type.Union([
        Type.Any({ description: 'A JSON schema for inputs the request accepts.' }),
        Type.Null(),
      ]),
    ),
    data_input_values_str: Type.Optional(
      Type.Union([
        Type.String({ description: 'A JSON string of input values for the request.' }),
        Type.Null(),
      ]),
    ),
    headers: Type.Optional(
      Type.Union(
        [
          Type.String({
            description:
              'A template string that should resolve to a JSON object representing the headers.',
            examples: ['{{ data.request_headers }}'],
          }),
          Type.Array(
            Type.Object({
              key: Type.String({ description: 'The key of the header.', examples: ['X-API-Key'] }),
              value: Type.String({
                description: 'The value of the header.',
                examples: ['1234567890'],
              }),
            }),
            {
              description:
                'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
              examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
            },
          ),
        ],
        {
          description:
            'The headers of the request. Can be a template string or a list of key-value pairs.',
          examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
        },
      ),
    ),
    method: Type.Union(
      [
        Type.Literal('get'),
        Type.Literal('post'),
        Type.Literal('put'),
        Type.Literal('delete'),
        Type.Literal('patch'),
      ],
      { description: 'The HTTP method of the request.', examples: ['post'] },
    ),
    query_params: Type.Optional(
      Type.Union(
        [
          Type.String({
            description:
              'A template string that should resolve to a JSON object representing the query params.',
            examples: ['{{ data.request_query_params }}'],
          }),
          Type.Array(
            Type.Object({
              key: Type.String({ description: 'The key of the query param.', examples: ['key'] }),
              value: Type.String({
                description: 'The value of the query param.',
                examples: ['value'],
              }),
            }),
            {
              description:
                'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
              examples: [[{ key: 'key', value: 'value' }]],
            },
          ),
        ],
        {
          description:
            'The query params of the request. Can be a template string or a list of key-value pairs.',
          examples: [[{ key: 'key', value: 'value' }]],
        },
      ),
    ),
    response_path: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A JSON path into the response that is merged into the workflow data.',
        }),
        Type.Null(),
      ]),
    ),
    signing_key: Type.Optional(
      Type.Union([
        Type.String({ description: 'The signing key used to sign the request.' }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL of the request.', examples: ['https://example.com'] }),
    ),
  },
  {
    ref: 'ReusableRequestSettings',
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
  },
)

export type ReusableRequestSettings = Static<typeof ReusableRequestSettingsSchema>

export const ReusableRequestSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([
        Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
          description: 'Conditions that must be met before the request runs.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the reusable request was created.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An internal note about the reusable request.' }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the reusable request exists.',
    }),
    key: Type.String({
      description:
        'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
    }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'A name for the reusable request.' }), Type.Null()]),
    ),
    settings: ReusableRequestSettingsSchema,
    sha: Type.Optional(
      Type.Union([
        Type.String({ description: 'The SHA hash of the reusable request.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('http_fetch', {
      description: 'The reusable request type. Only http_fetch is supported.',
      examples: ['http_fetch'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the reusable request was last updated.',
    }),
  },
  {
    ref: 'ReusableRequest',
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
  },
)

export type ReusableRequest = Static<typeof ReusableRequestSchema>

export const WrappedReusableRequestResponseSchema = Type.Object(
  { reusable_request: ReusableRequestSchema },
  {
    ref: 'WrappedReusableRequestResponse',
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
  },
)

export type WrappedReusableRequestResponse = Static<typeof WrappedReusableRequestResponseSchema>

export const PushTemplateSchema = Type.Object(
  {
    settings: Type.Object(
      {
        delivery_type: Type.Union([Type.Literal('silent'), Type.Literal('content')], {
          description:
            'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
          examples: ['content'],
        }),
        payload_overrides: Type.Optional(
          Type.String({
            description: 'A JSON object that overrides the payload sent to the push provider.',
            examples: ['{"name": "John"}'],
          }),
        ),
      },
      {
        description:
          'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
      },
    ),
    text_body: Type.String({
      description: 'The body of the push notification.',
      examples: ['Hello, world!'],
    }),
    title: Type.String({
      description: 'The title of the push notification.',
      examples: ['Hello, world!'],
    }),
  },
  {
    ref: 'PushTemplate',
    description: 'A push notification template.',
    examples: [
      {
        settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
        text_body: 'Hello, world!',
        title: 'Hello, world!',
      },
    ],
  },
)

export type PushTemplate = Static<typeof PushTemplateSchema>

export const TranslationCommitResourceMetadataSchema = Type.Object(
  {
    locale_code: Type.String({
      description: 'The locale code of the translation.',
      examples: ['en'],
    }),
    namespace: Type.Union([
      Type.String({
        description: 'The namespace of the translation, or null if it has none.',
        examples: ['courses'],
      }),
      Type.Null(),
    ]),
    tenant: Type.Union([
      Type.String({
        description: "The tenant the translation is scoped to, or null if it isn't tenant-scoped.",
        examples: ['acme'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TranslationCommitResourceMetadata',
    description: 'Details about the translation a commit changed.',
    examples: [{ locale_code: 'en', namespace: 'courses', tenant: null }],
  },
)

export type TranslationCommitResourceMetadata = Static<
  typeof TranslationCommitResourceMetadataSchema
>

export const CommitResourceSchema = Type.Object(
  {
    identifier: Type.String({ description: 'The unique identifier for the resource.' }),
    metadata: Type.Optional(
      Type.Union([
        Type.Union([TranslationCommitResourceMetadataSchema], {
          description:
            'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union(
      [
        Type.Literal('audience'),
        Type.Literal('email_layout'),
        Type.Literal('guide'),
        Type.Literal('message_type'),
        Type.Literal('partial'),
        Type.Literal('reusable_request'),
        Type.Literal('translation'),
        Type.Literal('workflow'),
      ],
      { description: 'The type of the resource object.', examples: ['workflow'] },
    ),
  },
  {
    ref: 'CommitResource',
    description: 'The resource object associated with the commit.',
    examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
  },
)

export type CommitResource = Static<typeof CommitResourceSchema>

export const MessageTypeBooleanFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Boolean({
              description: 'The default value of the boolean field.',
              examples: [true],
            }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the boolean field.' },
      ),
    ),
    type: Type.Literal('boolean', { description: 'The type of the field.', examples: ['boolean'] }),
  },
  {
    ref: 'MessageTypeBooleanField',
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
  },
)

export type MessageTypeBooleanField = Static<typeof MessageTypeBooleanFieldSchema>

export const MessageTypeTextFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The default value of the text field.',
                examples: ['A placeholder'],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          max_length: Type.Optional(Type.Integer({ examples: [100] })),
          min_length: Type.Optional(Type.Integer({ examples: [10] })),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the text field.' },
      ),
    ),
    type: Type.Literal('text', { description: 'The type of the field.', examples: ['text'] }),
  },
  {
    ref: 'MessageTypeTextField',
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
  },
)

export type MessageTypeTextField = Static<typeof MessageTypeTextFieldSchema>

export const MessageTypeButtonFieldSchema = Type.Object(
  {
    action: MessageTypeTextFieldSchema,
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the button field.' },
      ),
    ),
    text: MessageTypeTextFieldSchema,
    type: Type.Literal('button', { description: 'The type of the field.', examples: ['button'] }),
  },
  {
    ref: 'MessageTypeButtonField',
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
  },
)

export type MessageTypeButtonField = Static<typeof MessageTypeButtonFieldSchema>

export const MessageTypeColorFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.String({ description: 'The default hex color value.', examples: ['#FF0000'] }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the color field.' },
      ),
    ),
    type: Type.Literal('color', { description: 'The type of the field.', examples: ['color'] }),
  },
  {
    ref: 'MessageTypeColorField',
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
  },
)

export type MessageTypeColorField = Static<typeof MessageTypeColorFieldSchema>

export const MessageTypeUrlFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The default value of the URL field.',
                examples: ['https://example.com'],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the url field.' },
      ),
    ),
    type: Type.Literal('url', { description: 'The type of the field.', examples: ['url'] }),
  },
  {
    ref: 'MessageTypeUrlField',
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
  },
)

export type MessageTypeUrlField = Static<typeof MessageTypeUrlFieldSchema>

export const MessageTypeImageFieldSchema = Type.Object(
  {
    action: MessageTypeTextFieldSchema,
    alt: MessageTypeTextFieldSchema,
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the image field.' },
      ),
    ),
    type: Type.Literal('image', { description: 'The type of the field.', examples: ['image'] }),
    url: MessageTypeUrlFieldSchema,
  },
  {
    ref: 'MessageTypeImageField',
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
  },
)

export type MessageTypeImageField = Static<typeof MessageTypeImageFieldSchema>

export const MessageTypeJsonFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                {
                  description: 'The default value of the JSON field.',
                  examples: [{ key: 'value' }],
                },
              ),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
          schema: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                {
                  description:
                    'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
                  examples: [{ properties: { key: { type: 'string' } } }],
                },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Settings for the json field.' },
      ),
    ),
    type: Type.Literal('json', { description: 'The type of the field.', examples: ['json'] }),
  },
  {
    ref: 'MessageTypeJsonField',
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
  },
)

export type MessageTypeJsonField = Static<typeof MessageTypeJsonFieldSchema>

export const MessageTypeListFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.Array(Type.Any(), {
                description: 'The default value of the list field.',
                examples: [[{ answer: 'A notification platform', question: 'What is Knock?' }]],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          item_schema: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                {
                  description:
                    'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
                  examples: [
                    {
                      properties: { answer: { type: 'string' }, question: { type: 'string' } },
                      type: 'object',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the list field.' },
      ),
    ),
    type: Type.Literal('list', { description: 'The type of the field.', examples: ['list'] }),
  },
  {
    ref: 'MessageTypeListField',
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
  },
)

export type MessageTypeListField = Static<typeof MessageTypeListFieldSchema>

export const MessageTypeMarkdownFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.String({
              description: 'The default value of the markdown field.',
              examples: ['# Heading\n\nThis is **bold** and this is *italic*.'],
            }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the markdown field.' },
      ),
    ),
    type: Type.Literal('markdown', {
      description: 'The type of the field.',
      examples: ['markdown'],
    }),
  },
  {
    ref: 'MessageTypeMarkdownField',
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
  },
)

export type MessageTypeMarkdownField = Static<typeof MessageTypeMarkdownFieldSchema>

export const MessageTypeMultiSelectFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Object(
      {
        default: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'The default values for the multi-select field.',
              examples: [['option1', 'option3']],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              examples: ['A description of the field, used in the UI as a hint text.'],
            }),
            Type.Null(),
          ]),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Object({
              label: Type.Optional(
                Type.String({
                  description: 'The display label for the option.',
                  examples: ['Option 1'],
                }),
              ),
              value: Type.String({
                description: 'The value for the option.',
                examples: ['option1'],
              }),
            }),
            { description: 'The available options for the multi-select field.' },
          ),
        ),
        placeholder: Type.Optional(
          Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
        ),
        required: Type.Optional(
          Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
        ),
      },
      { description: 'Settings for the multi_select field.' },
    ),
    type: Type.Literal('multi_select', {
      description: 'The type of the field.',
      examples: ['multi_select'],
    }),
  },
  {
    ref: 'MessageTypeMultiSelectField',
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
  },
)

export type MessageTypeMultiSelectField = Static<typeof MessageTypeMultiSelectFieldSchema>

export const MessageTypeNumberFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.Number({ description: 'The default numeric value.', examples: [42] }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          max: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Optional inclusive maximum allowed value.' }),
              Type.Null(),
            ]),
          ),
          min: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Optional inclusive minimum allowed value.' }),
              Type.Null(),
            ]),
          ),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
          unit_label: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Optional short label shown after the input (e.g. px, kg).',
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Settings for the number field.' },
      ),
    ),
    type: Type.Literal('number', { description: 'The type of the field.', examples: ['number'] }),
  },
  {
    ref: 'MessageTypeNumberField',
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
  },
)

export type MessageTypeNumberField = Static<typeof MessageTypeNumberFieldSchema>

export const MessageTypeSelectFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Object(
      {
        default: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The default value for the select field.',
              examples: ['option1'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              examples: ['A description of the field, used in the UI as a hint text.'],
            }),
            Type.Null(),
          ]),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Object({
              label: Type.Optional(
                Type.String({
                  description: 'The display label for the option.',
                  examples: ['Option 1'],
                }),
              ),
              value: Type.String({
                description: 'The value for the option.',
                examples: ['option1'],
              }),
            }),
            { description: 'The available options for the select field.' },
          ),
        ),
        placeholder: Type.Optional(
          Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
        ),
        required: Type.Optional(
          Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
        ),
      },
      { description: 'Settings for the select field.' },
    ),
    type: Type.Literal('select', { description: 'The type of the field.', examples: ['select'] }),
  },
  {
    ref: 'MessageTypeSelectField',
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
  },
)

export type MessageTypeSelectField = Static<typeof MessageTypeSelectFieldSchema>

export const MessageTypeTextareaFieldSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique key of the field.', examples: ['key'] }),
    label: Type.Union([
      Type.String({ description: 'The label of the field.', examples: ['Label'] }),
      Type.Null(),
    ]),
    settings: Type.Optional(
      Type.Object(
        {
          default: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The default value of the textarea field.',
                examples: ['A placeholder'],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
              Type.Null(),
            ]),
          ),
          max_length: Type.Optional(Type.Integer({ examples: [1000] })),
          min_length: Type.Optional(Type.Integer({ examples: [10] })),
          placeholder: Type.Optional(
            Type.Union([Type.String({ examples: ['A placeholder for the field.'] }), Type.Null()]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field is required.', examples: [true] }),
          ),
        },
        { description: 'Settings for the textarea field.' },
      ),
    ),
    type: Type.Literal('textarea', {
      description: 'The type of the field.',
      examples: ['textarea'],
    }),
  },
  {
    ref: 'MessageTypeTextareaField',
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
  },
)

export type MessageTypeTextareaField = Static<typeof MessageTypeTextareaFieldSchema>

export const PartialRequestSchema = Type.Object(
  {
    content: Type.String({ description: 'The partial content.' }),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    icon_name: Type.Optional(
      Type.String({ description: 'The name of the icon to be used in the visual editor.' }),
    ),
    input_schema: Type.Optional(
      Type.Array(
        Type.Union([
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
        { description: 'The field types available for the partial.' },
      ),
    ),
    name: Type.String({
      description: 'A name for the partial. Must be at maximum 255 characters in length.',
    }),
    type: Type.Union(
      [Type.Literal('html'), Type.Literal('text'), Type.Literal('json'), Type.Literal('markdown')],
      { description: "The partial type. One of 'html', 'json', 'markdown', 'text'." },
    ),
    visual_block_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      }),
    ),
  },
  {
    ref: 'PartialRequest',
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
  },
)

export type PartialRequest = Static<typeof PartialRequestSchema>

export const RecipientReferenceSchema = Type.Union(
  [
    Type.String({ description: 'A user ID.', examples: ['user_1'] }),
    Type.Object(
      {
        collection: Type.String({ description: 'The collection of the object.' }),
        id: Type.String({ description: 'The ID of the object.' }),
      },
      {
        description: 'An object reference.',
        examples: [{ collection: 'projects', id: 'project_1' }],
      },
    ),
  ],
  {
    ref: 'RecipientReference',
    description:
      'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
    examples: [{ collection: 'projects', id: 'project_1' }],
  },
)

export type RecipientReference = Static<typeof RecipientReferenceSchema>

export const BrandingOverridesSchema = Type.Union([
  Type.Object(
    {
      dark_icon_url: Type.Optional(
        Type.Union([
          Type.String({ description: 'A URL for a dark mode icon override.' }),
          Type.Null(),
        ]),
      ),
      dark_logo_url: Type.Optional(
        Type.Union([
          Type.String({ description: 'A URL for a dark mode logo override.' }),
          Type.Null(),
        ]),
      ),
      dark_primary_color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The dark mode primary brand color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      dark_primary_color_contrast: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The dark mode contrast color for the primary brand color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      icon_url: Type.Optional(
        Type.Union([
          Type.String({ description: 'A URL for a light mode icon override.' }),
          Type.Null(),
        ]),
      ),
      logo_url: Type.Optional(
        Type.Union([
          Type.String({ description: 'A URL for a light mode logo override.' }),
          Type.Null(),
        ]),
      ),
      primary_color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode primary brand color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      primary_color_contrast: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode contrast color for the primary brand color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      primary_text_color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode primary text color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      secondary_text_color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode secondary text color in hex format.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'BrandingOverrides',
      additionalProperties: false,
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
    },
  ),
  Type.Null(),
])

export type BrandingOverrides = Static<typeof BrandingOverridesSchema>

export const EmailLayoutRequestSchema = Type.Object(
  {
    branding_overrides: Type.Optional(BrandingOverridesSchema),
    footer_links: Type.Optional(
      Type.Array(
        Type.Object({
          text: Type.String({ description: 'The text to display as the link.' }),
          url: Type.String({ description: 'The URL to link to.' }),
        }),
        { description: 'A list of one or more items to show in the footer of the email layout.' },
      ),
    ),
    html_layout: Type.String({
      description: 'The complete HTML or MJML content of the email layout.',
    }),
    is_mjml: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The friendly name of this email layout.' }),
    text_layout: Type.String({
      description: 'The complete plain text content of the email layout.',
    }),
  },
  {
    ref: 'EmailLayoutRequest',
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
  },
)

export type EmailLayoutRequest = Static<typeof EmailLayoutRequestSchema>

export const PreviewEmailLayoutRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientReferenceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'The actor to reference in the preview.',
      }),
    ),
    data: Type.Optional(Type.Any({ description: 'The data to pass to the layout for rendering.' })),
    email_layout: EmailLayoutRequestSchema,
    recipient: RecipientReferenceSchema,
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The tenant to associate with the preview. Must not contain whitespace.',
        }),
        Type.Null(),
      ]),
    ),
    workflow: Type.Optional(
      Type.Union([
        Type.Object(
          {
            categories: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), { description: 'Workflow categories.' }),
                Type.Null(),
              ]),
            ),
            key: Type.String({ description: 'The workflow key.' }),
          },
          {
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PreviewEmailLayoutRequest',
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
  },
)

export type PreviewEmailLayoutRequest = Static<typeof PreviewEmailLayoutRequestSchema>

export const AssetUploadRequestSchema = Type.Object(
  {
    content_length: Type.Integer({
      minimum: 1,
      maximum: 5000000,
      description:
        'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
    }),
    filename: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
        }),
        Type.Null(),
      ]),
    ),
    mime_type: Type.String({
      description: 'The MIME type of the file. One of image/jpeg, image/png, or image/gif.',
      examples: ['image/png'],
    }),
  },
  {
    ref: 'AssetUploadRequest',
    description: 'A request for a time-limited URL the client uses to upload an asset file.',
    examples: [{ content_length: 20480, filename: 'logo.png', mime_type: 'image/png' }],
  },
)

export type AssetUploadRequest = Static<typeof AssetUploadRequestSchema>

export const ChannelProviderSettingSchema = Type.Object(
  {
    default: Type.Union([
      Type.Any({
        description:
          "The value the setting takes when a channel doesn't set it, or null when it has no default.",
      }),
      Type.Null(),
    ]),
    enum: Type.Union([
      Type.Array(Type.String(), {
        description: 'The values the setting accepts, or null when it accepts any value.',
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: "The setting's key in a channel's provider settings." }),
    required: Type.Boolean({ description: 'Whether the provider always requires the setting.' }),
    secret: Type.Boolean({
      description:
        'Whether the setting is a secret. Secret values are write-only and never returned.',
    }),
    type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('boolean'),
        Type.Literal('integer'),
        Type.Literal('number'),
        Type.Literal('object'),
        Type.Literal('array'),
      ],
      { description: "The JSON type of the setting's value." },
    ),
  },
  {
    ref: 'ChannelProviderSetting',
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
  },
)

export type ChannelProviderSetting = Static<typeof ChannelProviderSettingSchema>

export const ChannelProviderSchema = Type.Object(
  {
    channel_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app'),
        Type.Literal('in_app_feed'),
        Type.Literal('in_app_guide'),
        Type.Literal('sms'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('http'),
      ],
      { description: 'The type of channel the provider sends messages through.' },
    ),
    id: Type.String({ description: "The provider's id, used as a channel's `provider`." }),
    name: Type.String({ description: "The provider's display name." }),
    settings: Type.Array(ChannelProviderSettingSchema, {
      description: "The settings the provider takes in a channel's environment settings.",
    }),
  },
  {
    ref: 'ChannelProvider',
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
  },
)

export type ChannelProvider = Static<typeof ChannelProviderSchema>

export const ChannelProvidersResponseSchema = Type.Object(
  { entries: Type.Array(ChannelProviderSchema, { description: 'Channel providers.' }) },
  {
    ref: 'ChannelProvidersResponse',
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
  },
)

export type ChannelProvidersResponse = Static<typeof ChannelProvidersResponseSchema>

export const AuditLogSchema = Type.Object(
  {
    action: Type.String({
      description: 'The action that was performed, such as `workflow.updated` or `seat.removed`.',
      examples: ['workflow.updated'],
    }),
    actor: Type.Union([
      Type.Object(
        {
          email: Type.String({ description: 'The email address of the user.' }),
          id: Type.String({ format: 'uuid', description: 'The unique identifier for the user.' }),
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of the user.' }), Type.Null()]),
          ),
        },
        {
          description: 'The Knock user who performed the action.',
          examples: [
            {
              email: 'ada@example.com',
              id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
              name: 'Ada Lovelace',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    agent_session_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The agent session that performed the action, when the source is an agent.',
      }),
      Type.Null(),
    ]),
    environment: Type.Union([
      Type.String({
        description:
          'The slug of the environment or branch where the action happened. Null for account-level actions.',
        examples: ['development'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the audit log entry.',
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the action happened.',
    }),
    ip_address: Type.Union([
      Type.String({ description: 'The IP address of the request that performed the action.' }),
      Type.Null(),
    ]),
    location: Type.Union([
      Type.Object(
        {
          city: Type.Optional(Type.Union([Type.String({ description: 'The city.' }), Type.Null()])),
          country_code: Type.Optional(
            Type.Union([Type.String({ description: 'The country code.' }), Type.Null()]),
          ),
          region_code: Type.Optional(
            Type.Union([Type.String({ description: 'The region code.' }), Type.Null()]),
          ),
        },
        {
          description: 'The location derived from the request IP address.',
          examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
        },
      ),
      Type.Null(),
    ]),
    project_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The project the action belongs to. Null for account-level actions.',
      }),
      Type.Null(),
    ]),
    request_id: Type.Union([
      Type.String({ description: 'The id of the request that performed the action.' }),
      Type.Null(),
    ]),
    request_source: Type.Union([
      Type.Union([Type.Literal('dashboard'), Type.Literal('mapi'), Type.Literal('agent')], {
        description: 'Where the action originated.',
      }),
      Type.Null(),
    ]),
    resource: Type.Object(
      {
        id: Type.String({
          description: 'The stored id of the resource. External user and object ids are not UUIDs.',
        }),
        identifier: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
              examples: ['welcome'],
            }),
            Type.Null(),
          ]),
        ),
        type: Type.Union(
          [
            Type.Literal('account'),
            Type.Literal('account_user'),
            Type.Literal('api_key'),
            Type.Literal('asset'),
            Type.Literal('audience'),
            Type.Literal('broadcast'),
            Type.Literal('channel'),
            Type.Literal('channel_group'),
            Type.Literal('email_layout'),
            Type.Literal('environment'),
            Type.Literal('environment_defaults'),
            Type.Literal('event_action_mapping'),
            Type.Literal('external_audience'),
            Type.Literal('goal'),
            Type.Literal('guide'),
            Type.Literal('guide_group'),
            Type.Literal('invite'),
            Type.Literal('member'),
            Type.Literal('message_type'),
            Type.Literal('object'),
            Type.Literal('partial'),
            Type.Literal('permission_group'),
            Type.Literal('preference_category'),
            Type.Literal('preference_center'),
            Type.Literal('preference_center_domain'),
            Type.Literal('reusable_request'),
            Type.Literal('service_token'),
            Type.Literal('signing_key'),
            Type.Literal('source'),
            Type.Literal('subscription'),
            Type.Literal('tag'),
            Type.Literal('translation'),
            Type.Literal('user'),
            Type.Literal('variable'),
            Type.Literal('view'),
            Type.Literal('webhook'),
            Type.Literal('workflow'),
            Type.Literal('unknown'),
          ],
          { description: 'The type of the resource.', examples: ['workflow'] },
        ),
      },
      {
        description:
          'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
        examples: [
          { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
        ],
      },
    ),
  },
  {
    ref: 'AuditLog',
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
  },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const RequestTemplateHeadersSchema = Type.Union(
  [
    Type.String({
      description:
        'A template string that should resolve to a JSON object representing the headers.',
      examples: ['{{ data.request_headers }}'],
    }),
    Type.Array(
      Type.Object({
        key: Type.String({ description: 'The key of the header.', examples: ['X-API-Key'] }),
        value: Type.String({ description: 'The value of the header.', examples: ['1234567890'] }),
      }),
      {
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      },
    ),
  ],
  {
    ref: 'RequestTemplateHeaders',
    description:
      'The headers of the request. Can be a template string or a list of key-value pairs.',
    examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
  },
)

export type RequestTemplateHeaders = Static<typeof RequestTemplateHeadersSchema>

export const SendWindowSchema = Type.Object(
  {
    day: Type.Union(
      [
        Type.Literal('monday'),
        Type.Literal('tuesday'),
        Type.Literal('wednesday'),
        Type.Literal('thursday'),
        Type.Literal('friday'),
        Type.Literal('saturday'),
        Type.Literal('sunday'),
      ],
      { description: 'The day of the week.' },
    ),
    from: Type.Optional(
      Type.Union([
        Type.String({ description: 'The start time of the send window.', examples: ['09:00'] }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([Type.Literal('send'), Type.Literal('do_not_send')], {
      description: 'The type of send window.',
      examples: ['send'],
    }),
    until: Type.Optional(
      Type.Union([
        Type.String({ description: 'The end time of the send window.', examples: ['17:00'] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SendWindow',
    description: 'A send window time for a notification. Describes a single day.',
    examples: [{ day: 'monday', from: '09:00', type: 'send', until: '17:00' }],
  },
)

export type SendWindow = Static<typeof SendWindowSchema>

export const WebhookTemplateSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the request. Only used for POST or PUT requests.',
          examples: ['{"key": "value"}'],
        }),
        Type.Null(),
      ]),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.String({ description: 'The key of the header.', examples: ['X-API-Key'] }),
          value: Type.String({ description: 'The value of the header.', examples: ['1234567890'] }),
        }),
        {
          description:
            'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        },
      ),
    ),
    method: Type.Union(
      [
        Type.Literal('get'),
        Type.Literal('post'),
        Type.Literal('put'),
        Type.Literal('delete'),
        Type.Literal('patch'),
      ],
      { description: 'The HTTP method of the webhook.', examples: ['post'] },
    ),
    query_params: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.String({ description: 'The key of the query param.', examples: ['key'] }),
          value: Type.String({ description: 'The value of the query param.', examples: ['value'] }),
        }),
        {
          description:
            'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        },
      ),
    ),
    url: Type.String({ description: 'The URL of the webhook.', examples: ['https://example.com'] }),
  },
  {
    ref: 'WebhookTemplate',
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
  },
)

export type WebhookTemplate = Static<typeof WebhookTemplateSchema>

export const WorkflowWebhookStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_type: Type.Optional(
      Type.Literal('http', {
        description: 'The type of the channel step. Always `http` for webhook steps.',
        examples: ['http'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: WebhookTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowWebhookStep',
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
  },
)

export type WorkflowWebhookStep = Static<typeof WorkflowWebhookStepSchema>

export const InAppFeedTemplateSchema = Type.Object(
  {
    action_buttons: Type.Optional(
      Type.Array(
        Type.Object(
          {
            action: Type.String({
              description: 'The URI for this action.',
              examples: ['https://example.com'],
            }),
            label: Type.String({
              description: 'The label of the action button.',
              examples: ['Button 1'],
            }),
          },
          { description: 'A single-action button to be rendered in an in-app feed cell.' },
        ),
        { description: 'The action buttons of the in-app feed message.' },
      ),
    ),
    action_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
          examples: ['https://example.com'],
        }),
        Type.Null(),
      ]),
    ),
    markdown_body: Type.String({
      description: 'The markdown body of the in-app feed.',
      examples: ['Hello, world!'],
    }),
  },
  {
    ref: 'InAppFeedTemplate',
    description: 'An in-app feed template.',
    examples: [
      {
        action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
        action_url: 'https://example.com',
        markdown_body: 'Hello, world!',
      },
    ],
  },
)

export type InAppFeedTemplate = Static<typeof InAppFeedTemplateSchema>

export const WorkflowInAppFeedStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_overrides: Type.Optional(
      Type.Union([InAppFeedChannelSettingsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: Type.Optional(
      Type.Literal('in_app_feed', {
        description: 'The type of the channel step. Always `in_app_feed` for in-app feed steps.',
        examples: ['in_app_feed'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: InAppFeedTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowInAppFeedStep',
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
  },
)

export type WorkflowInAppFeedStep = Static<typeof WorkflowInAppFeedStepSchema>

export const WorkflowInAppGuideStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_type: Type.Literal('in_app_guide', {
      description: 'The type of the channel step. Always `in_app_guide` for in-app guide steps.',
      examples: ['in_app_guide'],
    }),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    guide_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
          examples: ['onboarding'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowInAppGuideStep',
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
  },
)

export type WorkflowInAppGuideStep = Static<typeof WorkflowInAppGuideStepSchema>

export const ChatChannelSettingsSchema = Type.Object(
  {
    email_based_user_id_resolution: Type.Optional(
      Type.Boolean({
        description:
          "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
        examples: [true],
      }),
    ),
    link_tracking: Type.Optional(
      Type.Boolean({
        description: 'Whether to track link clicks on chat notifications.',
        examples: [true],
      }),
    ),
    link_tracking_uses_short_links: Type.Optional(
      Type.Boolean({
        description:
          'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'ChatChannelSettings',
    description:
      'Chat channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [
      {
        email_based_user_id_resolution: true,
        link_tracking: true,
        link_tracking_uses_short_links: true,
      },
    ],
  },
)

export type ChatChannelSettings = Static<typeof ChatChannelSettingsSchema>

export const ChatTemplateSchema = Type.Object(
  {
    json_body: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
          examples: ['{"type": "text", "text": "Hello, world!"}'],
        }),
        Type.Null(),
      ]),
    ),
    markdown_body: Type.String({
      description: 'The markdown body of the chat template.',
      examples: ['Hello, world!'],
    }),
    summary: Type.Optional(
      Type.String({
        description:
          'The summary of the chat template. Used by some chat apps in their push notifications.',
        examples: ['Hello, world!'],
      }),
    ),
  },
  {
    ref: 'ChatTemplate',
    description: 'A chat template.',
    examples: [{ json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' }],
  },
)

export type ChatTemplate = Static<typeof ChatTemplateSchema>

export const WorkflowChatStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_overrides: Type.Optional(
      Type.Union([ChatChannelSettingsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: Type.Optional(
      Type.Literal('chat', {
        description: 'The type of the channel step. Always `chat` for chat steps.',
        examples: ['chat'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: ChatTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowChatStep',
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
  },
)

export type WorkflowChatStep = Static<typeof WorkflowChatStepSchema>

export const SmsTemplateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              payload_overrides: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A JSON object that overrides the payload sent to the SMS provider.',
                    examples: ['{"name": "John"}'],
                  }),
                  Type.Null(),
                ]),
              ),
              to_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
                    examples: ['+1234567890'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
            },
          ),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        { description: 'The settings for the SMS template. Can be omitted.' },
      ),
    ),
    text_body: Type.String({ description: 'The message of the SMS.', examples: ['Hello, world!'] }),
  },
  {
    ref: 'SmsTemplate',
    description: 'An SMS template.',
    examples: [
      {
        settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
        text_body: 'Hello, world!',
      },
    ],
  },
)

export type SmsTemplate = Static<typeof SmsTemplateSchema>

export const WorkflowSmsStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_overrides: Type.Optional(
      Type.Union([SmsChannelSettingsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: Type.Optional(
      Type.Literal('sms', {
        description: 'The type of the channel step. Always `sms` for SMS steps.',
        examples: ['sms'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: SmsTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowSmsStep',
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
  },
)

export type WorkflowSmsStep = Static<typeof WorkflowSmsStepSchema>

export const PushChannelSettingsSchema = Type.Object(
  {
    token_deregistration: Type.Optional(
      Type.Boolean({
        description:
          'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'PushChannelSettings',
    description:
      'Push channel settings. Only used as configuration as part of a workflow channel step.',
    examples: [{ token_deregistration: true }],
  },
)

export type PushChannelSettings = Static<typeof PushChannelSettingsSchema>

export const WorkflowPushStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_overrides: Type.Optional(
      Type.Union([PushChannelSettingsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: Type.Optional(
      Type.Literal('push', {
        description: 'The type of the channel step. Always `push` for push steps.',
        examples: ['push'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: PushTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowPushStep',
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
  },
)

export type WorkflowPushStep = Static<typeof WorkflowPushStepSchema>

export const EmailChannelSettingsSchema = Type.Object(
  {
    bcc_address: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The BCC address on email notifications. Supports liquid.',
          examples: ['hello@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    cc_address: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The CC address on email notifications. Supports liquid.',
          examples: ['hello@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    from_address: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email address from which this channel will send. Supports liquid.',
          examples: ['hello@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    from_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name from which this channel will send. Supports liquid.',
          examples: ['John Doe'],
        }),
        Type.Null(),
      ]),
    ),
    json_overrides: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
          examples: ['{"some_override": true}'],
        }),
        Type.Null(),
      ]),
    ),
    link_tracking: Type.Optional(
      Type.Boolean({
        description: 'Whether to track link clicks on email notifications.',
        examples: [true],
      }),
    ),
    open_tracking: Type.Optional(
      Type.Boolean({
        description: 'Whether to track opens on email notifications.',
        examples: [true],
      }),
    ),
    reply_to_address: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Reply-to address on email notifications. Supports liquid.',
          examples: ['hello@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    to_address: Type.Optional(
      Type.String({
        description:
          'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
        examples: ['hello@example.com'],
      }),
    ),
  },
  {
    ref: 'EmailChannelSettings',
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
  },
)

export type EmailChannelSettings = Static<typeof EmailChannelSettingsSchema>

export const EmailButtonSetBlockButtonSchema = Type.Object(
  {
    action: Type.String({ description: 'The action of the button.' }),
    label: Type.String({ description: 'The label of the button.' }),
    size_attrs: Type.Optional(
      Type.Object(
        {
          is_fullwidth: Type.Optional(
            Type.Boolean({ description: 'Whether the button is full width.' }),
          ),
          size: Type.Optional(
            Type.Union([Type.Literal('sm'), Type.Literal('md'), Type.Literal('lg')], {
              description: 'The size of the button.',
            }),
          ),
        },
        { description: 'The size attributes of the button.' },
      ),
    ),
    style_attrs: Type.Optional(
      Type.Object(
        {
          background_color: Type.Optional(
            Type.String({ description: 'The background color of the button.' }),
          ),
          border_color: Type.Optional(
            Type.String({ description: 'The border color of the button.' }),
          ),
          border_radius: Type.Optional(
            Type.Integer({ description: 'The border radius of the button.' }),
          ),
          border_width: Type.Optional(
            Type.Integer({ description: 'The border width of the button.' }),
          ),
          text_color: Type.Optional(Type.String({ description: 'The text color of the button.' })),
        },
        { description: 'The style attributes of the button.' },
      ),
    ),
    variant: Type.Union([Type.Literal('solid'), Type.Literal('outline')], {
      description: 'The variant of the button.',
      examples: ['solid'],
    }),
  },
  {
    ref: 'EmailButtonSetBlockButton',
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
  },
)

export type EmailButtonSetBlockButton = Static<typeof EmailButtonSetBlockButtonSchema>

export const EmailButtonSetBlockSchema = Type.Object(
  {
    buttons: Type.Array(EmailButtonSetBlockButtonSchema, {
      description: 'A list of buttons in the button set.',
    }),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          column_gap: Type.Integer({
            description: 'The column_gap layout attribute of the block.',
          }),
          horizontal_align: Type.Union(
            [Type.Literal('left'), Type.Literal('center'), Type.Literal('right')],
            { description: 'The horizontal alignment of the block.' },
          ),
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: Type.Literal('button_set', {
      description: 'The type of the block.',
      examples: ['button_set'],
    }),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailButtonSetBlock',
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
  },
)

export type EmailButtonSetBlock = Static<typeof EmailButtonSetBlockSchema>

export const EmailDividerBlockSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: Type.Literal('divider', { description: 'The type of the block.', examples: ['divider'] }),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailDividerBlock',
    description: 'A divider block in an email template.',
    examples: [
      {
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'divider',
      },
    ],
  },
)

export type EmailDividerBlock = Static<typeof EmailDividerBlockSchema>

export const EmailHtmlBlockSchema = Type.Object(
  {
    content: Type.String({
      description:
        'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    }),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: Type.Literal('html', { description: 'The type of the block.', examples: ['html'] }),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailHtmlBlock',
    description: 'An HTML block in an email template.',
    examples: [
      {
        content: '<p>Hello, world!</p>',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'html',
      },
    ],
  },
)

export type EmailHtmlBlock = Static<typeof EmailHtmlBlockSchema>

export const EmailImageBlockSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.String({ description: 'Optional action URL for the image.' }), Type.Null()]),
    ),
    alt: Type.Optional(
      Type.Union([Type.String({ description: 'Alt text for the image.' }), Type.Null()]),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          horizontal_align: Type.Union(
            [Type.Literal('left'), Type.Literal('center'), Type.Literal('right')],
            { description: 'The horizontal alignment of the block.' },
          ),
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    style_attrs: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.String({ description: 'The width of the image.', examples: ['100%'] }),
          ),
        },
        { description: 'The style attributes of the image.' },
      ),
    ),
    type: Type.Literal('image', { description: 'The type of the block.', examples: ['image'] }),
    url: Type.String({ format: 'uri', description: 'The URL of the image to display.' }),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailImageBlock',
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
  },
)

export type EmailImageBlock = Static<typeof EmailImageBlockSchema>

export const EmailMarkdownBlockSchema = Type.Object(
  {
    content: Type.String({
      description:
        'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    }),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: Type.Literal('markdown', {
      description: 'The type of the block.',
      examples: ['markdown'],
    }),
    variant: Type.Optional(
      Type.Literal('default', {
        description: 'The flavor of markdown to use for the block.',
        examples: ['default'],
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailMarkdownBlock',
    description: 'A markdown block in an email template.',
    examples: [
      {
        content: '# Hello, world!',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'markdown',
      },
    ],
  },
)

export type EmailMarkdownBlock = Static<typeof EmailMarkdownBlockSchema>

export const EmailPartialBlockSchema = Type.Object(
  {
    attrs: Type.Any({ description: 'The attributes to pass to the partial block.' }),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the block.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    key: Type.String({ description: 'The key of the partial block to invoke.' }),
    layout_attrs: Type.Optional(
      Type.Object(
        {
          padding_bottom: Type.Integer({
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: Type.Integer({
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: Type.Integer({
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: Type.Integer({
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    name: Type.String({ description: 'The name of the partial block.' }),
    type: Type.Literal('partial', { description: 'The type of the block.', examples: ['partial'] }),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'EmailPartialBlock',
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
  },
)

export type EmailPartialBlock = Static<typeof EmailPartialBlockSchema>

export const EmailVisualBlocksSchema = Type.Array(
  Type.Union([
    EmailButtonSetBlockSchema,
    EmailDividerBlockSchema,
    EmailHtmlBlockSchema,
    EmailImageBlockSchema,
    EmailMarkdownBlockSchema,
    EmailPartialBlockSchema,
  ]),
  {
    ref: 'EmailVisualBlocks',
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
  },
)

export type EmailVisualBlocks = Static<typeof EmailVisualBlocksSchema>

export const EmailTemplateSchema = Type.Object(
  {
    html_body: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
          examples: ['<p>Hello, world!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    is_mjml: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Object(
      {
        attachment_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
              examples: ['attachments'],
            }),
            Type.Null(),
          ]),
        ),
        layout_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
              examples: ['default'],
            }),
            Type.Null(),
          ]),
        ),
        pre_content: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
        examples: [{ layout_key: 'default' }],
      },
    ),
    subject: Type.String({
      description:
        'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      examples: ['Hello, world!'],
    }),
    text_body: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
          examples: ['Hello, world!'],
        }),
        Type.Null(),
      ]),
    ),
    visual_blocks: Type.Optional(
      Type.Union([EmailVisualBlocksSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
      }),
    ),
  },
  {
    ref: 'EmailTemplate',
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
  },
)

export type EmailTemplate = Static<typeof EmailTemplateSchema>

export const WorkflowEmailStepSchema = Type.Object(
  {
    channel_group_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
          examples: ['postmark'],
        }),
        Type.Null(),
      ]),
    ),
    channel_overrides: Type.Optional(
      Type.Union([EmailChannelSettingsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: Type.Optional(
      Type.Literal('email', {
        description:
          'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
        examples: ['email'],
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Send a message to the channel'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Channel'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['channel_step'],
    }),
    send_windows: Type.Optional(
      Type.Union([
        Type.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        Type.Null(),
      ]),
    ),
    template: EmailTemplateSchema,
    type: Type.Literal('channel', {
      description: 'The type of the workflow step.',
      examples: ['channel'],
    }),
  },
  {
    ref: 'WorkflowEmailStep',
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
  },
)

export type WorkflowEmailStep = Static<typeof WorkflowEmailStepSchema>

export const WorkflowAIAgentStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['AI agent step description'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['AI agent step'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['ai_1'],
    }),
    settings: Type.Object(
      {
        halt_on_error: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether to halt the workflow if the AI fetch fails.',
              examples: [true],
            }),
            Type.Null(),
          ]),
        ),
        model: Type.Union(
          [
            Type.Literal('anthropic:claude-haiku-4-5'),
            Type.Literal('anthropic:claude-sonnet-5'),
            Type.Literal('anthropic:claude-opus-5'),
            Type.Literal('anthropic:claude-sonnet-4-5'),
            Type.Literal('anthropic:claude-sonnet-4-6'),
            Type.Literal('anthropic:claude-opus-4-5'),
            Type.Literal('anthropic:claude-opus-4-6'),
            Type.Literal('openai:gpt-5.6-sol'),
            Type.Literal('openai:gpt-5.6-terra'),
            Type.Literal('openai:gpt-5.6-luna'),
            Type.Literal('openai:gpt-5.2-chat-latest'),
            Type.Literal('openai:gpt-5.2'),
            Type.Literal('openai:gpt-5.2-pro'),
          ],
          {
            description: 'The AI model to use in `provider:model` format.',
            examples: ['anthropic:claude-haiku-4-5'],
          },
        ),
        request_prompt: Type.String({
          description: 'The prompt template for the AI request. Supports Liquid templating.',
          examples: ['You are a helpful assistant.'],
        }),
        response_schema: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
              examples: ['{"type": "object", "properties": {"summary": {"type": "string"}}}'],
            }),
            Type.Null(),
          ]),
        ),
        response_type: Type.Union([Type.Literal('text'), Type.Literal('json')], {
          description: 'The type of response to expect from the AI model.',
          examples: ['text'],
        }),
        web_search_enabled: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether to enable web search for the AI request.',
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The settings for the AI agent step.' },
    ),
    type: Type.Literal('ai_agent', {
      description: 'The type of the workflow step.',
      examples: ['ai_agent'],
    }),
  },
  {
    ref: 'WorkflowAIAgentStep',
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
  },
)

export type WorkflowAIAgentStep = Static<typeof WorkflowAIAgentStepSchema>

export const DurationSchema = Type.Object(
  {
    unit: Type.Union(
      [
        Type.Literal('minutes'),
        Type.Literal('hours'),
        Type.Literal('days'),
        Type.Literal('weeks'),
        Type.Literal('months'),
      ],
      { description: 'The unit of time.', examples: ['minutes'] },
    ),
    value: Type.Integer({ description: 'The value of the duration.', examples: [10] }),
  },
  {
    ref: 'Duration',
    description: 'A duration of time, represented as a unit and a value.',
    examples: [{ unit: 'minutes', value: 10 }],
  },
)

export type Duration = Static<typeof DurationSchema>

export const DelayTimeWindowSchema = Type.Object(
  {
    day: Type.Union(
      [
        Type.Literal('monday'),
        Type.Literal('tuesday'),
        Type.Literal('wednesday'),
        Type.Literal('thursday'),
        Type.Literal('friday'),
        Type.Literal('saturday'),
        Type.Literal('sunday'),
      ],
      { description: 'The day of the week.' },
    ),
    from: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The time the window opens. When blank, the window is open all day.',
          examples: ['09:00'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([Type.Literal('open'), Type.Literal('closed')], {
      description:
        'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
      examples: ['open'],
    }),
    until: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time the window closes. When blank, the window is open until the end of the day.',
          examples: ['17:00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DelayTimeWindow',
    description:
      'A time window for a delay step. Describes a single day and when the delay can resume on it.',
    examples: [{ day: 'monday', from: '09:00', type: 'open', until: '17:00' }],
  },
)

export type DelayTimeWindow = Static<typeof DelayTimeWindowSchema>

export const WorkflowDelayStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this delay step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Delay for 10 seconds'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Delay'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['delay_step'],
    }),
    settings: Type.Object(
      {
        delay_for: Type.Optional(
          Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
            description:
              'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
          }),
        ),
        delay_until_field_path: Type.Optional(
          Type.String({
            description:
              'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
            examples: ['recipient.delay_until'],
          }),
        ),
        delay_until_time_windows: Type.Optional(
          Type.Union([
            Type.Array(DelayTimeWindowSchema, {
              description:
                'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
            }),
            Type.Null(),
          ]),
        ),
        workflow_version_mode: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('pinned'), Type.Literal('latest')], {
              description:
                'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
              examples: ['latest'],
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
      },
    ),
    type: Type.Literal('delay', {
      description: 'The type of the workflow step.',
      examples: ['delay'],
    }),
  },
  {
    ref: 'WorkflowDelayStep',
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
  },
)

export type WorkflowDelayStep = Static<typeof WorkflowDelayStepSchema>

export const WorkflowWaitForEventIntegrationSourceEventSchema = Type.Object(
  {
    event_key: Type.String({
      description: 'The name of the event to wait for.',
      examples: ['order.updated'],
    }),
    event_type: Type.Literal('integration_source', {
      description: 'The type of event to wait for.',
      examples: ['integration_source'],
    }),
    integration_source_key: Type.String({
      description: 'The key of the integration source that emits the event to wait for.',
      examples: ['segment'],
    }),
    recipient_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
          examples: ['body.userId'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WorkflowWaitForEventIntegrationSourceEvent',
    description: 'An integration source event to wait for.',
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'userId',
      },
    ],
  },
)

export type WorkflowWaitForEventIntegrationSourceEvent = Static<
  typeof WorkflowWaitForEventIntegrationSourceEventSchema
>

export const WorkflowWaitForEventMessageEventSchema = Type.Object(
  {
    event_key: Type.Union(
      [
        Type.Literal('created'),
        Type.Literal('queued'),
        Type.Literal('sent'),
        Type.Literal('not_sent'),
        Type.Literal('delivered'),
        Type.Literal('delivery_attempted'),
        Type.Literal('undelivered'),
        Type.Literal('bounced'),
        Type.Literal('complaint'),
        Type.Literal('read'),
        Type.Literal('unread'),
        Type.Literal('seen'),
        Type.Literal('unseen'),
        Type.Literal('archived'),
        Type.Literal('unarchived'),
        Type.Literal('interacted'),
        Type.Literal('link_clicked'),
      ],
      { description: 'The message lifecycle event to wait for.', examples: ['interacted'] },
    ),
    event_type: Type.Literal('message', {
      description: 'The type of event to wait for.',
      examples: ['message'],
    }),
    source_key: Type.String({
      description: 'The key of the message source to scope the wait to.',
      examples: ['engagement-workflow'],
    }),
    source_type: Type.Union(
      [Type.Literal('workflow'), Type.Literal('broadcast'), Type.Literal('guide')],
      { description: 'The type of message source to scope the wait to.', examples: ['workflow'] },
    ),
  },
  {
    ref: 'WorkflowWaitForEventMessageEvent',
    description: 'A message event to wait for from a message source.',
    examples: [
      {
        event_key: 'interacted',
        event_type: 'message',
        source_key: 'engagement-workflow',
        source_type: 'workflow',
      },
    ],
  },
)

export type WorkflowWaitForEventMessageEvent = Static<typeof WorkflowWaitForEventMessageEventSchema>

export const WorkflowWaitForEventWorkflowEventSchema = Type.Object(
  {
    event_key: Type.Union([Type.Literal('started'), Type.Literal('completed')], {
      description: 'The workflow lifecycle event to wait for.',
      examples: ['completed'],
    }),
    event_type: Type.Literal('workflow', {
      description: 'The type of event to wait for.',
      examples: ['workflow'],
    }),
    source_key: Type.String({
      description: 'The key of the workflow whose lifecycle event should match this wait.',
      examples: ['onboarding'],
    }),
  },
  {
    ref: 'WorkflowWaitForEventWorkflowEvent',
    description:
      'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
    examples: [{ event_key: 'completed', event_type: 'workflow', source_key: 'onboarding' }],
  },
)

export type WorkflowWaitForEventWorkflowEvent = Static<
  typeof WorkflowWaitForEventWorkflowEventSchema
>

export const WorkflowWaitForEventAudienceEventSchema = Type.Object(
  {
    audience_key: Type.String({
      description: 'The key of the audience to wait for membership changes.',
      examples: ['vip-users'],
    }),
    event_key: Type.Union([Type.Literal('enter'), Type.Literal('exit')], {
      description: 'The audience membership transition to wait for.',
      examples: ['enter'],
    }),
    event_type: Type.Literal('audience', {
      description: 'The type of event to wait for.',
      examples: ['audience'],
    }),
  },
  {
    ref: 'WorkflowWaitForEventAudienceEvent',
    description:
      'An audience membership event to wait for when a recipient enters or exits an audience.',
    examples: [{ audience_key: 'vip-users', event_key: 'enter', event_type: 'audience' }],
  },
)

export type WorkflowWaitForEventAudienceEvent = Static<
  typeof WorkflowWaitForEventAudienceEventSchema
>

export const WorkflowWaitForEventRecipientEventSchema = Type.Object(
  {
    event_key: Type.Optional(
      Type.Literal('updated', {
        description: 'Recipient lifecycle event to wait for. Always "updated" today.',
        examples: ['updated'],
      }),
    ),
    event_type: Type.Literal('recipient', {
      description: 'The type of event to wait for.',
      examples: ['recipient'],
    }),
  },
  {
    ref: 'WorkflowWaitForEventRecipientEvent',
    description: 'A recipient updated event to wait for from the workflow recipient.',
    examples: [{ event_key: 'updated', event_type: 'recipient' }],
  },
)

export type WorkflowWaitForEventRecipientEvent = Static<
  typeof WorkflowWaitForEventRecipientEventSchema
>

export const WorkflowWaitForEventStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Wait for the order to be updated.'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Wait for event'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['wait_for_event_1'],
    }),
    settings: Type.Union(
      [
        Type.Object(
          {
            event: WorkflowWaitForEventIntegrationSourceEventSchema,
            expires_after: Type.Optional(
              Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: Type.Optional(
              Type.Array(
                Type.Object({
                  conditions: Type.Optional(
                    Type.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: Type.Optional(
                    Type.Literal('and', {
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              }),
            ),
            on_timeout: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              }),
            ),
          },
          { description: 'Settings for waiting on an integration source event.' },
        ),
        Type.Object(
          {
            event: WorkflowWaitForEventMessageEventSchema,
            expires_after: Type.Optional(
              Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: Type.Array(
              Type.Object({
                conditions: Type.Optional(
                  Type.Array(ConditionSchema, { description: 'A list of conditions.' }),
                ),
                operator: Type.Optional(
                  Type.Literal('and', {
                    description: 'The operator used to join the conditions in the group.',
                    examples: ['and'],
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
              },
            ),
            on_match: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              }),
            ),
            on_timeout: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              }),
            ),
          },
          { description: 'Settings for waiting on a message event.' },
        ),
        Type.Object(
          {
            event: WorkflowWaitForEventWorkflowEventSchema,
            expires_after: Type.Optional(
              Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: Type.Array(
              Type.Object({
                conditions: Type.Optional(
                  Type.Array(ConditionSchema, { description: 'A list of conditions.' }),
                ),
                operator: Type.Optional(
                  Type.Literal('and', {
                    description: 'The operator used to join the conditions in the group.',
                    examples: ['and'],
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
              },
            ),
            on_match: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              }),
            ),
            on_timeout: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              }),
            ),
          },
          { description: 'Settings for waiting on a workflow event.' },
        ),
        Type.Object(
          {
            event: WorkflowWaitForEventAudienceEventSchema,
            expires_after: Type.Optional(
              Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: Type.Optional(
              Type.Array(
                Type.Object({
                  conditions: Type.Optional(
                    Type.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: Type.Optional(
                    Type.Literal('and', {
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              }),
            ),
            on_timeout: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              }),
            ),
          },
          { description: 'Settings for waiting on an audience membership event.' },
        ),
        Type.Object(
          {
            event: WorkflowWaitForEventRecipientEventSchema,
            expires_after: Type.Optional(
              Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: Type.Optional(
              Type.Array(
                Type.Object({
                  conditions: Type.Optional(
                    Type.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: Type.Optional(
                    Type.Literal('and', {
                      description: 'The operator used to join the conditions in the group.',
                      examples: ['and'],
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when a matching event is received.',
                examples: ['continue'],
              }),
            ),
            on_timeout: Type.Optional(
              Type.Union([Type.Literal('continue'), Type.Literal('halt')], {
                description: 'The action to take when the wait expires before a match.',
                examples: ['halt'],
              }),
            ),
          },
          { description: 'Settings for waiting on a recipient change event.' },
        ),
      ],
      {
        description:
          'The settings for the wait for event step. When `event.event_type` is `message` or `workflow`, `match_conditions` is required.',
      },
    ),
    type: Type.Literal('wait_for_event', {
      description: 'The type of the workflow step.',
      examples: ['wait_for_event'],
    }),
  },
  {
    ref: 'WorkflowWaitForEventStep',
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
  },
)

export type WorkflowWaitForEventStep = Static<typeof WorkflowWaitForEventStepSchema>

export const WorkflowBatchStepSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Batch step description'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Batch step'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['batch_step'],
    }),
    settings: Type.Object(
      {
        batch_execution_mode: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('accumulate'), Type.Literal('flush_leading')], {
              description:
                'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
              examples: ['accumulate'],
            }),
            Type.Null(),
          ]),
        ),
        batch_items_max_limit: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
              examples: [1000],
            }),
            Type.Null(),
          ]),
        ),
        batch_items_render_limit: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
              examples: [10],
            }),
            Type.Null(),
          ]),
        ),
        batch_key: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The data property to use to batch notifications per recipient.',
              examples: ['data.project_id'],
            }),
            Type.Null(),
          ]),
        ),
        batch_order: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description:
                'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
              examples: ['asc'],
            }),
            Type.Null(),
          ]),
        ),
        batch_until_field_path: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
              examples: ['recipient.batch_until'],
            }),
            Type.Null(),
          ]),
        ),
        batch_window: Type.Optional(
          Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
            description:
              'The window of time to collect events in the batch. Must be 90 days or less.',
          }),
        ),
        batch_window_extension_limit: Type.Optional(
          Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
            description:
              'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
          }),
        ),
        batch_window_type: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('fixed'), Type.Literal('sliding')], {
              description: 'The type of the batch window used. One of: `fixed` or `sliding`.',
              examples: ['fixed'],
            }),
            Type.Null(),
          ]),
        ),
        workflow_version_mode: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('pinned'), Type.Literal('latest')], {
              description:
                'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
              examples: ['latest'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The settings for the batch step.' },
    ),
    type: Type.Literal('batch', {
      description: 'The type of the workflow step.',
      examples: ['batch'],
    }),
  },
  {
    ref: 'WorkflowBatchStep',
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
  },
)

export type WorkflowBatchStep = Static<typeof WorkflowBatchStepSchema>

export const RequestTemplateSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the request. Only used for POST or PUT requests.',
          examples: ['{"key": "value"}'],
        }),
        Type.Null(),
      ]),
    ),
    headers: Type.Optional(
      Type.Union(
        [
          Type.String({
            description:
              'A template string that should resolve to a JSON object representing the headers.',
            examples: ['{{ data.request_headers }}'],
          }),
          Type.Array(
            Type.Object({
              key: Type.String({ description: 'The key of the header.', examples: ['X-API-Key'] }),
              value: Type.String({
                description: 'The value of the header.',
                examples: ['1234567890'],
              }),
            }),
            {
              description:
                'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
              examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
            },
          ),
        ],
        {
          description:
            'The headers of the request. Can be a template string or a list of key-value pairs.',
          examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
        },
      ),
    ),
    method: Type.Union(
      [
        Type.Literal('get'),
        Type.Literal('post'),
        Type.Literal('put'),
        Type.Literal('delete'),
        Type.Literal('patch'),
      ],
      { description: 'The HTTP method of the request.', examples: ['post'] },
    ),
    query_params: Type.Optional(
      Type.Union(
        [
          Type.String({
            description:
              'A template string that should resolve to a JSON object representing the query params.',
            examples: ['{{ data.request_query_params }}'],
          }),
          Type.Array(
            Type.Object({
              key: Type.String({ description: 'The key of the query param.', examples: ['key'] }),
              value: Type.String({
                description: 'The value of the query param.',
                examples: ['value'],
              }),
            }),
            {
              description:
                'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
              examples: [[{ key: 'key', value: 'value' }]],
            },
          ),
        ],
        {
          description:
            'The query params of the request. Can be a template string or a list of key-value pairs.',
          examples: [[{ key: 'key', value: 'value' }]],
        },
      ),
    ),
    url: Type.String({ description: 'The URL of the request.', examples: ['https://example.com'] }),
  },
  {
    ref: 'RequestTemplate',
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
  },
)

export type RequestTemplate = Static<typeof RequestTemplateSchema>

export const WorkflowFetchStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Fetch step description'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Fetch step'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['fetch_step'],
    }),
    settings: RequestTemplateSchema,
    type: Type.Literal('http_fetch', {
      description: 'The type of the workflow step.',
      examples: ['http_fetch'],
    }),
  },
  {
    ref: 'WorkflowFetchStep',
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
  },
)

export type WorkflowFetchStep = Static<typeof WorkflowFetchStepSchema>

export const WorkflowUpdateDataStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Update data step description.'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Update data'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['update_data_1'],
    }),
    settings: Type.Object(
      {
        data: Type.String({
          description:
            "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
          examples: ['{"key": "value"}'],
        }),
      },
      { description: 'The settings for the update data step.' },
    ),
    type: Type.Literal('update_data', {
      description: 'The type of the workflow step.',
      examples: ['update_data'],
    }),
  },
  {
    ref: 'WorkflowUpdateDataStep',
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
  },
)

export type WorkflowUpdateDataStep = Static<typeof WorkflowUpdateDataStepSchema>

export const WorkflowUpdateObjectStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Update object step description.'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Update object'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['update_object_1'],
    }),
    settings: Type.Object(
      {
        recipient_gid: Type.String({
          description:
            'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
          examples: ['gid://Object/projects/123'],
        }),
        update_properties: Type.String({
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the object.',
          examples: ['{"status": "active", "updated_at": "{{ timestamp }}"}'],
        }),
      },
      { description: 'The settings for the update object step.' },
    ),
    type: Type.Literal('update_object', {
      description: 'The type of the workflow step.',
      examples: ['update_object'],
    }),
  },
  {
    ref: 'WorkflowUpdateObjectStep',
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
  },
)

export type WorkflowUpdateObjectStep = Static<typeof WorkflowUpdateObjectStepSchema>

export const WorkflowUpdateTenantStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Update tenant step description.'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Update tenant'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['update_tenant_1'],
    }),
    settings: Type.Object(
      {
        recipient_gid: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
              examples: ['gid://Object/$tenants/tenant-123'],
            }),
            Type.Null(),
          ]),
        ),
        recipient_mode: Type.Union([Type.Literal('current'), Type.Literal('reference')], {
          description:
            "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
          examples: ['reference'],
        }),
        update_properties: Type.String({
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
          examples: ['{"name": "Updated Tenant", "status": "active"}'],
        }),
      },
      { description: 'The settings for the update tenant step.' },
    ),
    type: Type.Literal('update_tenant', {
      description: 'The type of the workflow step.',
      examples: ['update_tenant'],
    }),
  },
  {
    ref: 'WorkflowUpdateTenantStep',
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
  },
)

export type WorkflowUpdateTenantStep = Static<typeof WorkflowUpdateTenantStepSchema>

export const WorkflowUpdateUserStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Update user step description.'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Update user'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['update_user_1'],
    }),
    settings: Type.Object(
      {
        recipient_gid: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
              examples: ['gid://Object/$users/user-123'],
            }),
            Type.Null(),
          ]),
        ),
        recipient_mode: Type.Union([Type.Literal('current'), Type.Literal('reference')], {
          description:
            "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
          examples: ['reference'],
        }),
        update_properties: Type.String({
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the user.',
          examples: ['{"name": "Updated User", "email": "user@example.com"}'],
        }),
      },
      { description: 'The settings for the update user step.' },
    ),
    type: Type.Literal('update_user', {
      description: 'The type of the workflow step.',
      examples: ['update_user'],
    }),
  },
  {
    ref: 'WorkflowUpdateUserStep',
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
  },
)

export type WorkflowUpdateUserStep = Static<typeof WorkflowUpdateUserStepSchema>

export const WorkflowThrottleStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          examples: ['Throttle step description'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'A name for the workflow step.', examples: ['Throttle step'] }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['throttle_step'],
    }),
    settings: Type.Object(
      {
        throttle_key: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The data property to use to throttle notifications per recipient.',
              examples: ['data.project_id'],
            }),
            Type.Null(),
          ]),
        ),
        throttle_limit: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The maximum number of workflows to allow within the duration window. Defaults to 1.',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        throttle_window: Type.Optional(
          Type.Union([
            Type.Union([DurationSchema, Type.Union([Type.Any(), Type.Null()])], {
              description: 'The duration of the throttle window.',
            }),
            Type.Null(),
          ]),
        ),
        throttle_window_field_path: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
              examples: ['recipient.throttle_window'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The settings for the throttle step.' },
    ),
    type: Type.Literal('throttle', {
      description: 'The type of the workflow step.',
      examples: ['throttle'],
    }),
  },
  {
    ref: 'WorkflowThrottleStep',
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
  },
)

export type WorkflowThrottleStep = Static<typeof WorkflowThrottleStepSchema>

export const WorkflowTriggerWorkflowStepSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this trigger workflow step.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description for the workflow step.',
          examples: ['Trigger workflow step description'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A name for the workflow step.',
          examples: ['Trigger workflow step'],
        }),
        Type.Null(),
      ]),
    ),
    ref: Type.String({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      examples: ['trigger_workflow_step'],
    }),
    settings: Type.Object(
      {
        actor: Type.Optional(
          Type.String({
            description: 'The actor to trigger the workflow with. Supports liquid.',
            examples: ['{{ actor.id }}'],
          }),
        ),
        cancellation_key: Type.Optional(
          Type.String({
            description: 'The cancellation key to trigger the workflow with. Supports liquid.',
            examples: ['{{ workflow.cancellation_key }}'],
          }),
        ),
        data: Type.Optional(
          Type.String({
            description: 'The data to be supplied to the workflow. Supports liquid.',
            examples: ['{{ data | json }}'],
          }),
        ),
        recipients: Type.Optional(
          Type.String({
            description:
              'The recipients or recipient to trigger the workflow for. Supports liquid.',
            examples: ['{{ recipient.id }}'],
          }),
        ),
        tenant: Type.Optional(
          Type.String({
            description: 'The tenant to trigger the workflow with. Supports liquid.',
            examples: ['{{ tenant.id }}'],
          }),
        ),
        workflow_key: Type.Optional(
          Type.String({
            description: 'The key of the workflow to trigger. Supports liquid.',
            examples: ['dinosaurs-loose'],
          }),
        ),
      },
      { description: 'The settings for the workflow trigger workflow step.' },
    ),
    type: Type.Literal('trigger_workflow', {
      description: 'The type of the workflow step.',
      examples: ['trigger_workflow'],
    }),
  },
  {
    ref: 'WorkflowTriggerWorkflowStep',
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
  },
)

export type WorkflowTriggerWorkflowStep = Static<typeof WorkflowTriggerWorkflowStepSchema>

export const WorkflowRandomCohortStepSchema = Type.Cyclic(
  {
    WorkflowRandomCohortStepBranchSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the cohort branch.', examples: ['Control'] }),
        ),
        percentage: Type.String({
          description:
            'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
          examples: ['50'],
        }),
        steps: Type.Optional(
          Type.Array(Type.Ref('WorkflowStepSchema'), {
            description:
              'A list of steps that will be executed for recipients assigned to this cohort.',
          }),
        ),
        terminates: Type.Optional(
          Type.Boolean({
            description:
              'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
            examples: [false],
          }),
        ),
      },
      {
        description: 'A cohort branch in an experiment step.',
        examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
      },
    ),
    WorkflowStepSchema: Type.Union(
      [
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
        Type.Ref('WorkflowBranchStepSchema'),
        Type.Ref('WorkflowRandomCohortStepSchema'),
        WorkflowTriggerWorkflowStepSchema,
      ],
      {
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
      },
    ),
    WorkflowBranchStepSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object(
            {
              conditions: Type.Optional(
                Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
                  description: 'A set of conditions to be evaluated for this branch.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the branch.',
                  examples: ['The name of the branch.'],
                }),
              ),
              steps: Type.Optional(
                Type.Array(Type.Ref('WorkflowStepSchema'), {
                  description: 'A list of steps that will be executed if the branch is chosen.',
                }),
              ),
              terminates: Type.Optional(
                Type.Boolean({
                  description:
                    'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                  examples: [true],
                }),
              ),
            },
            {
              description: 'A branch in a branch step.',
              examples: [
                {
                  conditions: {
                    all: [
                      { argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' },
                    ],
                  },
                  name: 'Pro plan',
                  steps: [],
                  terminates: false,
                },
              ],
            },
          ),
          { description: 'A list of workflow branches to be evaluated.' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
            examples: ['Branch description'],
          }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Branch'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['branch_step'],
        }),
        type: Type.Literal('branch', { description: 'The type of step.', examples: ['branch'] }),
      },
      {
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
      },
    ),
    WorkflowRandomCohortStepSchema: Type.Object(
      {
        cohort_branches: Type.Array(Type.Ref('WorkflowRandomCohortStepBranchSchema'), {
          description:
            'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
        }),
        cohort_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
              examples: ['tenant.id'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
              examples: ['Experiment step description.'],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Experiment'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['experiment_1'],
        }),
        type: Type.Literal('random_cohort', {
          description: 'The type of step.',
          examples: ['random_cohort'],
        }),
      },
      {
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
      },
    ),
  },
  'WorkflowRandomCohortStepSchema',
  { ref: 'WorkflowRandomCohortStep' },
)

export type WorkflowRandomCohortStep = Static<typeof WorkflowRandomCohortStepSchema>

export const WorkflowRandomCohortStepBranchSchema = Type.Cyclic(
  {
    WorkflowRandomCohortStepSchema: Type.Object(
      {
        cohort_branches: Type.Array(Type.Ref('WorkflowRandomCohortStepBranchSchema'), {
          description:
            'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
        }),
        cohort_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
              examples: ['tenant.id'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
              examples: ['Experiment step description.'],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Experiment'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['experiment_1'],
        }),
        type: Type.Literal('random_cohort', {
          description: 'The type of step.',
          examples: ['random_cohort'],
        }),
      },
      {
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
      },
    ),
    WorkflowStepSchema: Type.Union(
      [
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
        Type.Ref('WorkflowBranchStepSchema'),
        Type.Ref('WorkflowRandomCohortStepSchema'),
        WorkflowTriggerWorkflowStepSchema,
      ],
      {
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
      },
    ),
    WorkflowBranchStepSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object(
            {
              conditions: Type.Optional(
                Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
                  description: 'A set of conditions to be evaluated for this branch.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the branch.',
                  examples: ['The name of the branch.'],
                }),
              ),
              steps: Type.Optional(
                Type.Array(Type.Ref('WorkflowStepSchema'), {
                  description: 'A list of steps that will be executed if the branch is chosen.',
                }),
              ),
              terminates: Type.Optional(
                Type.Boolean({
                  description:
                    'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                  examples: [true],
                }),
              ),
            },
            {
              description: 'A branch in a branch step.',
              examples: [
                {
                  conditions: {
                    all: [
                      { argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' },
                    ],
                  },
                  name: 'Pro plan',
                  steps: [],
                  terminates: false,
                },
              ],
            },
          ),
          { description: 'A list of workflow branches to be evaluated.' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
            examples: ['Branch description'],
          }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Branch'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['branch_step'],
        }),
        type: Type.Literal('branch', { description: 'The type of step.', examples: ['branch'] }),
      },
      {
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
      },
    ),
    WorkflowRandomCohortStepBranchSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the cohort branch.', examples: ['Control'] }),
        ),
        percentage: Type.String({
          description:
            'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
          examples: ['50'],
        }),
        steps: Type.Optional(
          Type.Array(Type.Ref('WorkflowStepSchema'), {
            description:
              'A list of steps that will be executed for recipients assigned to this cohort.',
          }),
        ),
        terminates: Type.Optional(
          Type.Boolean({
            description:
              'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
            examples: [false],
          }),
        ),
      },
      {
        description: 'A cohort branch in an experiment step.',
        examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
      },
    ),
  },
  'WorkflowRandomCohortStepBranchSchema',
  { ref: 'WorkflowRandomCohortStepBranch' },
)

export type WorkflowRandomCohortStepBranch = Static<typeof WorkflowRandomCohortStepBranchSchema>

export const WorkflowStepSchema = Type.Cyclic(
  {
    WorkflowRandomCohortStepBranchSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the cohort branch.', examples: ['Control'] }),
        ),
        percentage: Type.String({
          description:
            'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
          examples: ['50'],
        }),
        steps: Type.Optional(
          Type.Array(Type.Ref('WorkflowStepSchema'), {
            description:
              'A list of steps that will be executed for recipients assigned to this cohort.',
          }),
        ),
        terminates: Type.Optional(
          Type.Boolean({
            description:
              'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
            examples: [false],
          }),
        ),
      },
      {
        description: 'A cohort branch in an experiment step.',
        examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
      },
    ),
    WorkflowRandomCohortStepSchema: Type.Object(
      {
        cohort_branches: Type.Array(Type.Ref('WorkflowRandomCohortStepBranchSchema'), {
          description:
            'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
        }),
        cohort_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
              examples: ['tenant.id'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
              examples: ['Experiment step description.'],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Experiment'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['experiment_1'],
        }),
        type: Type.Literal('random_cohort', {
          description: 'The type of step.',
          examples: ['random_cohort'],
        }),
      },
      {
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
      },
    ),
    WorkflowBranchStepSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object(
            {
              conditions: Type.Optional(
                Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
                  description: 'A set of conditions to be evaluated for this branch.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the branch.',
                  examples: ['The name of the branch.'],
                }),
              ),
              steps: Type.Optional(
                Type.Array(Type.Ref('WorkflowStepSchema'), {
                  description: 'A list of steps that will be executed if the branch is chosen.',
                }),
              ),
              terminates: Type.Optional(
                Type.Boolean({
                  description:
                    'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                  examples: [true],
                }),
              ),
            },
            {
              description: 'A branch in a branch step.',
              examples: [
                {
                  conditions: {
                    all: [
                      { argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' },
                    ],
                  },
                  name: 'Pro plan',
                  steps: [],
                  terminates: false,
                },
              ],
            },
          ),
          { description: 'A list of workflow branches to be evaluated.' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
            examples: ['Branch description'],
          }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Branch'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['branch_step'],
        }),
        type: Type.Literal('branch', { description: 'The type of step.', examples: ['branch'] }),
      },
      {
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
      },
    ),
    WorkflowStepSchema: Type.Union(
      [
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
        Type.Ref('WorkflowBranchStepSchema'),
        Type.Ref('WorkflowRandomCohortStepSchema'),
        WorkflowTriggerWorkflowStepSchema,
      ],
      {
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
      },
    ),
  },
  'WorkflowStepSchema',
  { ref: 'WorkflowStep' },
)

export type WorkflowStep = Static<typeof WorkflowStepSchema>

export const WorkflowBranchStepSchema = Type.Cyclic(
  {
    WorkflowRandomCohortStepBranchSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the cohort branch.', examples: ['Control'] }),
        ),
        percentage: Type.String({
          description:
            'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
          examples: ['50'],
        }),
        steps: Type.Optional(
          Type.Array(Type.Ref('WorkflowStepSchema'), {
            description:
              'A list of steps that will be executed for recipients assigned to this cohort.',
          }),
        ),
        terminates: Type.Optional(
          Type.Boolean({
            description:
              'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
            examples: [false],
          }),
        ),
      },
      {
        description: 'A cohort branch in an experiment step.',
        examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
      },
    ),
    WorkflowRandomCohortStepSchema: Type.Object(
      {
        cohort_branches: Type.Array(Type.Ref('WorkflowRandomCohortStepBranchSchema'), {
          description:
            'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
        }),
        cohort_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
              examples: ['tenant.id'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
              examples: ['Experiment step description.'],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Experiment'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['experiment_1'],
        }),
        type: Type.Literal('random_cohort', {
          description: 'The type of step.',
          examples: ['random_cohort'],
        }),
      },
      {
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
      },
    ),
    WorkflowStepSchema: Type.Union(
      [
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
        Type.Ref('WorkflowBranchStepSchema'),
        Type.Ref('WorkflowRandomCohortStepSchema'),
        WorkflowTriggerWorkflowStepSchema,
      ],
      {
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
      },
    ),
    WorkflowBranchStepSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object(
            {
              conditions: Type.Optional(
                Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
                  description: 'A set of conditions to be evaluated for this branch.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the branch.',
                  examples: ['The name of the branch.'],
                }),
              ),
              steps: Type.Optional(
                Type.Array(Type.Ref('WorkflowStepSchema'), {
                  description: 'A list of steps that will be executed if the branch is chosen.',
                }),
              ),
              terminates: Type.Optional(
                Type.Boolean({
                  description:
                    'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                  examples: [true],
                }),
              ),
            },
            {
              description: 'A branch in a branch step.',
              examples: [
                {
                  conditions: {
                    all: [
                      { argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' },
                    ],
                  },
                  name: 'Pro plan',
                  steps: [],
                  terminates: false,
                },
              ],
            },
          ),
          { description: 'A list of workflow branches to be evaluated.' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
            examples: ['Branch description'],
          }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'A name for the workflow step.', examples: ['Branch'] }),
            Type.Null(),
          ]),
        ),
        ref: Type.String({
          description: 'The reference key of the workflow step. Must be unique per workflow.',
          examples: ['branch_step'],
        }),
        type: Type.Literal('branch', { description: 'The type of step.', examples: ['branch'] }),
      },
      {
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
      },
    ),
  },
  'WorkflowBranchStepSchema',
  { ref: 'WorkflowBranchStep' },
)

export type WorkflowBranchStep = Static<typeof WorkflowBranchStepSchema>

export const MessageTypeVariantSchema = Type.Object(
  {
    fields: Type.Array(
      Type.Union([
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
      { description: 'The field types available for the variant.' },
    ),
    key: Type.String({
      description:
        'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the variant. Must be at maximum 255 characters in length.',
    }),
  },
  {
    ref: 'MessageTypeVariant',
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
  },
)

export type MessageTypeVariant = Static<typeof MessageTypeVariantSchema>

export const MessageTypeRequestSchema = Type.Object(
  {
    description: Type.Union([
      Type.String({
        description:
          'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
      }),
      Type.Null(),
    ]),
    icon_name: Type.Optional(Type.String({ description: 'The icon name of the message type.' })),
    name: Type.String({
      description: 'A name for the message type. Must be at maximum 255 characters in length.',
    }),
    preview: Type.String({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: Type.Optional(
      Type.String({
        description: 'The semantic version of the message type.',
        examples: ['1.0.0'],
      }),
    ),
    variants: Type.Optional(
      Type.Array(MessageTypeVariantSchema, { description: 'The variants of the message type.' }),
    ),
  },
  {
    ref: 'MessageTypeRequest',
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
  },
)

export type MessageTypeRequest = Static<typeof MessageTypeRequestSchema>

export const VariableRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
        }),
        Type.Null(),
      ]),
    ),
    environment_values: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
        description:
          'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
      }),
    ),
    type: Type.Union([Type.Literal('public'), Type.Literal('secret')], {
      description:
        'The type of the variable. Required, and it cannot be changed after the variable is created.',
    }),
    value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'VariableRequest',
    description: 'A request to create or update a variable.',
    examples: [
      {
        description: 'Source signing secret',
        environment_values: { development: 'my_dev_secret_value', production: '' },
        type: 'secret',
        value: 'my_secret_value',
      },
    ],
  },
)

export type VariableRequest = Static<typeof VariableRequestSchema>

export const GoalConditionSchema = Type.Object(
  {
    event: Type.Union(
      [WorkflowWaitForEventIntegrationSourceEventSchema, WorkflowWaitForEventAudienceEventSchema],
      { description: 'The event to track. Supports integration_source and audience event types.' },
    ),
    match_conditions: Type.Optional(
      Type.Array(ConditionGroupSchema, {
        description:
          'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
      }),
    ),
  },
  {
    ref: 'GoalCondition',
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
  },
)

export type GoalCondition = Static<typeof GoalConditionSchema>

export const GoalSchema = Type.Object(
  {
    condition: GoalConditionSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the goal was created. (read-only).',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional description for the goal. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the goal exists. (read-only).',
    }),
    key: Type.String({
      description:
        'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    name: Type.String({
      description:
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    sha: Type.String({ description: 'The SHA hash of the goal data. (read-only).' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the goal was last updated. (read-only).',
    }),
  },
  {
    ref: 'Goal',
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
  },
)

export type Goal = Static<typeof GoalSchema>

export const PaginatedGoalResponseSchema = Type.Object(
  {
    entries: Type.Array(GoalSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedGoalResponse',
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
  },
)

export type PaginatedGoalResponse = Static<typeof PaginatedGoalResponseSchema>

export const GoalAttachmentRequestSchema = Type.Object(
  {
    attribution_window_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 30,
        description:
          'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
      }),
    ),
  },
  {
    ref: 'GoalAttachmentRequest',
    description: 'Settings for the goal attachment.',
    examples: [{ attribution_window_days: 7 }],
  },
)

export type GoalAttachmentRequest = Static<typeof GoalAttachmentRequestSchema>

export const SourceEventActionMappingSchema = Type.Object(
  {
    action_parameters: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The action-specific parameters for the mapping.' }),
        Type.Null(),
      ]),
    ),
    action_type: Type.Union(
      [
        Type.Literal('workflows_trigger'),
        Type.Literal('users_identify'),
        Type.Literal('users_delete'),
        Type.Literal('objects_set'),
        Type.Literal('objects_delete'),
        Type.Literal('objects_subscribe'),
        Type.Literal('objects_unsubscribe'),
        Type.Literal('tenants_set'),
        Type.Literal('tenants_delete'),
        Type.Literal('audiences_add_member'),
        Type.Literal('audiences_remove_member'),
      ],
      { description: 'The action that is performed when this mapping matches a source event.' },
    ),
    active: Type.Boolean({
      description: 'Whether the mapping is active. Inactive mappings are skipped during execution.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the mapping was created.',
    }),
    event_type: Type.String({ description: 'The decoded event type that triggers the action.' }),
    is_deleted: Type.Boolean({
      description:
        "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the mapping was last updated.',
    }),
  },
  {
    ref: 'SourceEventActionMapping',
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
  },
)

export type SourceEventActionMapping = Static<typeof SourceEventActionMappingSchema>

export const SourcePreprocessScriptSchema = Type.Object(
  {
    language: Type.Literal('javascript', {
      description: 'The programming language used by the preprocess script.',
    }),
    source: Type.String({ description: 'The source code for the preprocess script.' }),
  },
  {
    ref: 'SourcePreprocessScript',
    description: 'A script that runs before source events are mapped.',
    examples: [{ language: 'javascript', source: 'return event;' }],
  },
)

export type SourcePreprocessScript = Static<typeof SourcePreprocessScriptSchema>

export const SourceEnvironmentSettingsSchema = Type.Object(
  {
    mappings: Type.Array(SourceEventActionMappingSchema, {
      description: 'Event action mappings configured for this source in the environment.',
    }),
    settings: Type.Object(
      {
        endpoint: Type.Optional(
          Type.String({
            description: 'The public endpoint that receives source events for this environment.',
          }),
        ),
        enforce_idempotency: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Whether the source processes events idempotently (CDP legacy sources only).',
            }),
            Type.Null(),
          ]),
        ),
        enforce_verification: Type.Optional(Type.Boolean()),
        event_type_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        handle_identifies: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether the source processes identify calls (CDP legacy sources only).',
            }),
            Type.Null(),
          ]),
        ),
        idempotency_key_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        preprocess_script: Type.Optional(
          Type.Union([
            Type.Union([SourcePreprocessScriptSchema], {
              description:
                'The resolved preprocess script for this source environment, if configured.',
            }),
            Type.Null(),
          ]),
        ),
        timestamp_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      {
        description:
          'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
      },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when these environment settings were last updated.',
    }),
  },
  {
    ref: 'SourceEnvironmentSettings',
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
  },
)

export type SourceEnvironmentSettings = Static<typeof SourceEnvironmentSettingsSchema>

export const SourceSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the source was created.',
    }),
    custom_image_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional URL for a custom image representing the source.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the source.' }),
        Type.Null(),
      ]),
    ),
    environment_settings: Type.Record(Type.String(), SourceEnvironmentSettingsSchema, {
      description: 'Per-environment settings keyed by environment slug.',
    }),
    key: Type.String({ description: 'The unique key for the source within the project.' }),
    name: Type.String({ description: 'The human-readable name of the source.' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the source was last updated.',
    }),
  },
  {
    ref: 'Source',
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
  },
)

export type Source = Static<typeof SourceSchema>

export const WrappedSourceResponseSchema = Type.Object(
  { source: SourceSchema },
  {
    ref: 'WrappedSourceResponse',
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
  },
)

export type WrappedSourceResponse = Static<typeof WrappedSourceResponseSchema>

export const RequestTemplateQueryParamsStringSchema = Type.String({
  ref: 'RequestTemplateQueryParamsString',
  description:
    'A template string that should resolve to a JSON object representing the query params.',
  examples: ['{{ data.request_query_params }}'],
})

export type RequestTemplateQueryParamsString = Static<typeof RequestTemplateQueryParamsStringSchema>

export const GuideActivationUrlPatternSchema = Type.Object(
  {
    directive: Type.Optional(
      Type.Union([Type.Literal('allow'), Type.Literal('block')], {
        description: 'Whether to allow or block the guide at the specified location.',
        default: 'allow',
      }),
    ),
    pathname: Type.Optional(
      Type.String({
        description: 'The URL pathname pattern to match against. Must be a valid URI path.',
        examples: ['/dashboard/*'],
      }),
    ),
    search: Type.Optional(
      Type.String({
        description:
          "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
        examples: ['tab=settings&*'],
      }),
    ),
  },
  {
    ref: 'GuideActivationUrlPattern',
    description:
      "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
    examples: [{ directive: 'allow', pathname: '/dashboard/*', search: 'tab=settings' }],
  },
)

export type GuideActivationUrlPattern = Static<typeof GuideActivationUrlPatternSchema>

export const GuideStepSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'A name for the step.' })),
    ref: Type.String({
      description:
        'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      examples: ['welcome-step'],
    }),
    schema_key: Type.String({
      description: 'The key of the template schema to use for this step.',
      examples: ['tooltip'],
    }),
    schema_semver: Type.String({
      description: 'The semantic version of the template schema to use.',
      examples: ['1.0.0'],
    }),
    schema_variant_key: Type.String({
      description: 'The key of the template schema variant to use.',
      examples: ['default'],
    }),
    values: Type.Optional(
      Type.Any({
        description:
          "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
        examples: [{ text_field: 'value' }],
      }),
    ),
  },
  {
    ref: 'GuideStep',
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
  },
)

export type GuideStep = Static<typeof GuideStepSchema>

export const GuideRequestSchema = Type.Object(
  {
    activation_url_patterns: Type.Optional(
      Type.Array(GuideActivationUrlPatternSchema, {
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      }),
    ),
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the guide was archived.',
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.String({ description: 'The key of the channel in which the guide exists.' }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the guide was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    guide_audience_conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      }),
    ),
    name: Type.String({
      description: 'A name for the guide. Must be at maximum 255 characters in length.',
    }),
    steps: Type.Array(GuideStepSchema, {
      description: 'A list of guide step objects in the guide.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    target_audience_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the target audience for the guide. When not set, will default to targeting all users.',
        }),
        Type.Null(),
      ]),
    ),
    target_property_conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      }),
    ),
  },
  {
    ref: 'GuideRequest',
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
  },
)

export type GuideRequest = Static<typeof GuideRequestSchema>

export const WebhookSchema = Type.Object(
  {
    active: Type.Boolean({ description: 'Whether the webhook is currently active.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the webhook was created.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the webhook.' }),
        Type.Null(),
      ]),
    ),
    event_types: Type.Array(Type.String(), {
      description:
        'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
    }),
    id: Type.String({ format: 'uuid', description: 'The unique identifier for the webhook.' }),
    secret_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the webhook was last updated.',
    }),
    url: Type.String({ description: 'The URL that the webhook will send events to.' }),
  },
  {
    ref: 'Webhook',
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
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const MemberUserSchema = Type.Object(
  {
    avatar_url: Type.Optional(
      Type.Union([
        Type.String({ description: "The URL of the user's avatar image." }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the user was created.',
    }),
    email: Type.String({ format: 'email', description: "The user's email address." }),
    id: Type.String({ format: 'uuid', description: "The user's unique identifier." }),
    name: Type.Optional(
      Type.Union([Type.String({ description: "The user's display name." }), Type.Null()]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the user was last updated.',
    }),
  },
  {
    ref: 'MemberUser',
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
  },
)

export type MemberUser = Static<typeof MemberUserSchema>

export const GoalCompletedEventSchema = Type.Object(
  {
    event_type: Type.Literal('goal_completed', {
      description: 'The type of event.',
      examples: ['goal_completed'],
    }),
  },
  {
    ref: 'GoalCompletedEvent',
    description: "The workflow's attached goal completed.",
    examples: [{ event_type: 'goal_completed' }],
  },
)

export type GoalCompletedEvent = Static<typeof GoalCompletedEventSchema>

export const ExitCriteriaIntegrationSourceEventSchema = Type.Object(
  {
    event_key: Type.String({ description: 'The name of the event.', examples: ['order.updated'] }),
    event_type: Type.Literal('integration_source', {
      description: 'The type of event.',
      examples: ['integration_source'],
    }),
    integration_source_key: Type.String({
      description: 'The key of the integration source that emits the event.',
      examples: ['segment'],
    }),
    recipient_path: Type.String({
      description:
        'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
      examples: ['body.userId'],
    }),
  },
  {
    ref: 'ExitCriteriaIntegrationSourceEvent',
    description: 'An integration source event that exits the run.',
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'body.userId',
      },
    ],
  },
)

export type ExitCriteriaIntegrationSourceEvent = Static<
  typeof ExitCriteriaIntegrationSourceEventSchema
>

export const ExitCriteriaSchema = Type.Union([
  Type.Array(
    Type.Object(
      {
        event: Type.Union(
          [
            GoalCompletedEventSchema,
            ExitCriteriaIntegrationSourceEventSchema,
            WorkflowWaitForEventAudienceEventSchema,
          ],
          {
            description:
              'The event to track. Supports goal_completed, integration_source, and audience.',
          },
        ),
        match_conditions: Type.Optional(
          Type.Array(ConditionGroupSchema, {
            description:
              'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
          }),
        ),
      },
      { description: 'A goal condition: an event plus optional match conditions.' },
    ),
    {
      ref: 'ExitCriteria',
      maxItems: 5,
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
    },
  ),
  Type.Null(),
])

export type ExitCriteria = Static<typeof ExitCriteriaSchema>

export const AudienceTriggerSchema = Type.Object(
  {
    audience_action_type: Type.Literal('member_added', {
      description: 'The action type that triggers the workflow.',
    }),
    audience_key: Type.String({
      description: 'The unique key of the audience that triggers the workflow.',
    }),
    type: Type.Literal('audience', { description: 'The trigger event type.' }),
  },
  {
    ref: 'AudienceTrigger',
    description:
      'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  },
)

export type AudienceTrigger = Static<typeof AudienceTriggerSchema>

export const TriggerParametersSchema = Type.Union([
  Type.Object(
    {
      actor: Type.Optional(
        Type.Union([
          Type.String({
            description: 'A liquid template string that will be evaluated to determine the actor.',
          }),
          Type.Null(),
        ]),
      ),
      cancellation_key: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A liquid template string that will be evaluated to determine the cancellation key.',
          }),
          Type.Null(),
        ]),
      ),
      data: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A liquid template string that will be evaluated and passed as the data payload.',
          }),
          Type.Null(),
        ]),
      ),
      recipients: Type.Optional(
        Type.Union([
          Type.String({
            description: 'A liquid template string that will be evaluated to determine recipients.',
          }),
          Type.Null(),
        ]),
      ),
      tenant: Type.Optional(
        Type.Union([
          Type.String({
            description: 'A liquid template string that will be evaluated to determine the tenant.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'TriggerParameters',
      description: 'Optional parameters to customize the triggered workflow run.',
      examples: [
        {
          actor: '{{ event.actorId }}',
          data: '{{ event.data }}',
          recipients: '[{{ event.userId }}]',
        },
      ],
    },
  ),
  Type.Null(),
])

export type TriggerParameters = Static<typeof TriggerParametersSchema>

export const SourceEventTriggerSchema = Type.Object(
  {
    event_name: Type.String({ description: 'The name of the event that triggers the workflow.' }),
    event_type: Type.Literal('track', {
      description: "The type of event. Currently only 'track' is supported.",
    }),
    integration_source_id: Type.String({
      format: 'uuid',
      description: 'The ID of the integration source that emits the event.',
    }),
    trigger_parameters: Type.Optional(TriggerParametersSchema),
    type: Type.Literal('source_event', { description: 'The trigger event type.' }),
  },
  {
    ref: 'SourceEventTrigger',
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
  },
)

export type SourceEventTrigger = Static<typeof SourceEventTriggerSchema>

export const WorkflowTriggerEventsSchema = Type.Union(
  [
    Type.Intersect([AudienceTriggerSchema, Type.Object({ type: Type.Literal('audience') })]),
    Type.Intersect([SourceEventTriggerSchema, Type.Object({ type: Type.Literal('source_event') })]),
  ],
  {
    ref: 'WorkflowTriggerEvents',
    description:
      'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  },
)

export type WorkflowTriggerEvents = Static<typeof WorkflowTriggerEventsSchema>

export const ShowWorkflowResponseSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
    }),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the workflow was created. (read-only).',
    }),
    created_by: Type.Optional(
      Type.Union([MemberUserSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Information about the user who created the workflow. Only included in detailed views. (read-only).',
      }),
    ),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when the workflow was deleted. (read-only).',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the workflow exists. (read-only).',
    }),
    exit_criteria: Type.Optional(ExitCriteriaSchema),
    key: Type.String({
      description:
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: Type.Optional(
      Type.Object(
        {
          is_commercial: Type.Optional(
            Type.Boolean({
              description: 'Whether the workflow is commercial. Defaults to false.',
              examples: [false],
            }),
          ),
          override_preferences: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              examples: [false],
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    sha: Type.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: Type.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: Type.Optional(
      Type.Any({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      }),
    ),
    trigger_events: Type.Optional(
      Type.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('every_trigger'),
          Type.Literal('once_per_recipient'),
          Type.Literal('once_per_recipient_per_tenant'),
        ],
        {
          description:
            'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
          examples: ['every_trigger'],
        },
      ),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the workflow was last updated. (read-only).',
    }),
    updated_by: Type.Optional(
      Type.Union([MemberUserSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
      }),
    ),
    valid: Type.Boolean({
      description: 'Whether the workflow and its steps are in a valid state. (read-only).',
    }),
  },
  {
    ref: 'ShowWorkflowResponse',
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
  },
)

export type ShowWorkflowResponse = Static<typeof ShowWorkflowResponseSchema>

export const StaticAudienceRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'A description of the audience.' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the audience.' }),
    type: Type.Literal('static', {
      description: 'The type of audience. Set to `static` for static audiences.',
    }),
  },
  {
    ref: 'StaticAudienceRequest',
    description: 'Request body for creating/updating a static audience.',
    examples: [
      { description: 'Manually managed list of beta testers', name: 'Beta users', type: 'static' },
    ],
  },
)

export type StaticAudienceRequest = Static<typeof StaticAudienceRequestSchema>

export const AudienceConditionSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
          examples: ['premium'],
        }),
        Type.Null(),
      ]),
    ),
    operator: Type.Union(
      [
        Type.Literal('equal_to'),
        Type.Literal('not_equal_to'),
        Type.Literal('greater_than'),
        Type.Literal('less_than'),
        Type.Literal('greater_than_or_equal_to'),
        Type.Literal('less_than_or_equal_to'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('contains_all'),
        Type.Literal('not_contains_all'),
        Type.Literal('is_timestamp_before'),
        Type.Literal('is_timestamp_on_or_after'),
        Type.Literal('is_timestamp_between'),
        Type.Literal('is_between'),
        Type.Literal('empty'),
        Type.Literal('not_empty'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('is_timestamp'),
        Type.Literal('is_timestamp_before_now'),
        Type.Literal('is_timestamp_on_or_after_now'),
        Type.Literal('is_audience_member'),
        Type.Literal('is_not_audience_member'),
      ],
      {
        description:
          "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
        examples: ['equal_to'],
      },
    ),
    property: Type.String({
      description:
        'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
      examples: ['recipient.plan'],
    }),
  },
  {
    ref: 'AudienceCondition',
    description: 'A condition to evaluate for audience membership.',
    examples: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
  },
)

export type AudienceCondition = Static<typeof AudienceConditionSchema>

export const DynamicAudienceRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'A description of the audience.' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the audience.' }),
    segments: Type.Optional(
      Type.Array(
        Type.Object({
          conditions: Type.Array(AudienceConditionSchema, {
            maxItems: 10,
            description:
              'A list of conditions within this segment, joined by AND. At most 10 conditions.',
          }),
        }),
        {
          maxItems: 10,
          description:
            'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR. At most 10 segments.',
        },
      ),
    ),
    type: Type.Literal('dynamic', {
      description: 'The type of audience. Set to `dynamic` for dynamic audiences.',
    }),
  },
  {
    ref: 'DynamicAudienceRequest',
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
  },
)

export type DynamicAudienceRequest = Static<typeof DynamicAudienceRequestSchema>

export const AudienceRequestSchema = Type.Union(
  [
    Type.Intersect([StaticAudienceRequestSchema, Type.Object({ type: Type.Literal('static') })]),
    Type.Intersect([DynamicAudienceRequestSchema, Type.Object({ type: Type.Literal('dynamic') })]),
  ],
  {
    ref: 'AudienceRequest',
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
  },
)

export type AudienceRequest = Static<typeof AudienceRequestSchema>

export const InlineIdentifyUserRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'The email address to set on the user.' }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The ID of the user.' }),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The display name to set on the user.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'InlineIdentifyUserRequest',
    additionalProperties: false,
    description:
      'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
    examples: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
  },
)

export type InlineIdentifyUserRequest = Static<typeof InlineIdentifyUserRequestSchema>

export const WorkflowSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
    }),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the workflow was created. (read-only).',
    }),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when the workflow was deleted. (read-only).',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the workflow exists. (read-only).',
    }),
    exit_criteria: Type.Optional(ExitCriteriaSchema),
    key: Type.String({
      description:
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: Type.Optional(
      Type.Object(
        {
          is_commercial: Type.Optional(
            Type.Boolean({
              description: 'Whether the workflow is commercial. Defaults to false.',
              examples: [false],
            }),
          ),
          override_preferences: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              examples: [false],
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    sha: Type.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: Type.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: Type.Optional(
      Type.Any({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      }),
    ),
    trigger_events: Type.Optional(
      Type.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('every_trigger'),
          Type.Literal('once_per_recipient'),
          Type.Literal('once_per_recipient_per_tenant'),
        ],
        {
          description:
            'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
          examples: ['every_trigger'],
        },
      ),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the workflow was last updated. (read-only).',
    }),
    valid: Type.Boolean({
      description: 'Whether the workflow and its steps are in a valid state. (read-only).',
    }),
  },
  {
    ref: 'Workflow',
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
  },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WarehouseSyncChangeTrackingSchema = Type.Object(
  {
    is_deleted_column: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
        }),
        Type.Null(),
      ]),
    ),
    last_modified_column: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WarehouseSyncChangeTracking',
    description: 'How the sync detects changed and deleted rows.',
    examples: [{ is_deleted_column: 'is_deleted', last_modified_column: 'updated_at' }],
  },
)

export type WarehouseSyncChangeTracking = Static<typeof WarehouseSyncChangeTrackingSchema>

export const WarehouseSyncMappingSchema = Type.Object(
  {
    on_null: Type.Optional(
      Type.Union([Type.Literal('set_null'), Type.Literal('preserve')], {
        description:
          'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
        default: 'set_null',
      }),
    ),
    source_column: Type.String({
      description:
        'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
    }),
    target_field: Type.String({ description: 'The Knock field to write the value to.' }),
  },
  {
    ref: 'WarehouseSyncMapping',
    description: 'Maps one column from the warehouse to one field in Knock.',
    examples: [{ on_null: 'set_null', source_column: 'email', target_field: 'email' }],
  },
)

export type WarehouseSyncMapping = Static<typeof WarehouseSyncMappingSchema>

export const WarehouseSyncSourceSchema = Type.Object(
  {
    mode: Type.Union([Type.Literal('relation'), Type.Literal('sql')], {
      description: 'Whether the sync reads a table or view, or a SQL query.',
    }),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the table or view. Required when `mode` is `relation`.',
        }),
        Type.Null(),
      ]),
    ),
    query: Type.Optional(
      Type.Union([
        Type.String({ description: 'The SQL query to read. Required when `mode` is `sql`.' }),
        Type.Null(),
      ]),
    ),
    schema: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The schema of the table or view. Required when `mode` is `relation`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WarehouseSyncSource',
    description:
      'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
    examples: [{ mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' }],
  },
)

export type WarehouseSyncSource = Static<typeof WarehouseSyncSourceSchema>

export const WarehouseSyncTargetSchema = Type.Union([
  Type.Object(
    {
      audience_key: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The key of the static audience the rows become members of.',
          }),
          Type.Null(),
        ]),
      ),
      collection: Type.Optional(
        Type.Union([
          Type.String({ description: 'The object collection the rows are written to.' }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'WarehouseSyncTarget',
      description:
        'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
      examples: [{ collection: 'projects' }],
    },
  ),
  Type.Null(),
])

export type WarehouseSyncTarget = Static<typeof WarehouseSyncTargetSchema>

export const WarehouseSyncSchema = Type.Object(
  {
    change_tracking: Type.Optional(WarehouseSyncChangeTrackingSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the sync was created. (read-only).',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional description of the sync. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Boolean({ description: 'Whether the sync runs on its schedule.' }),
    environment: Type.String({
      description: 'The slug of the environment the sync belongs to. (read-only).',
    }),
    frequency_minutes: Type.Union(
      [
        Type.Literal(10),
        Type.Literal(15),
        Type.Literal(60),
        Type.Literal(360),
        Type.Literal(720),
        Type.Literal(1440),
      ],
      { description: 'How often the sync runs, in minutes.' },
    ),
    has_unpublished_changes: Type.Boolean({
      description: "Whether the sync has a draft that hasn't been published.",
    }),
    key: Type.String({ description: 'The unique key of the sync in its environment.' }),
    last_failure: Type.Optional(
      Type.Union([
        Type.Object(
          {
            message: Type.Optional(Type.String({ description: 'What went wrong.' })),
            stage: Type.Optional(
              Type.Union([Type.Literal('extract'), Type.Literal('load'), Type.Literal('apply')], {
                description:
                  'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
              }),
            ),
          },
          { description: 'The last run failure, cleared when a run succeeds.' },
        ),
        Type.Null(),
      ]),
    ),
    last_published_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the sync was last published.' }),
        Type.Null(),
      ]),
    ),
    mappings: Type.Array(WarehouseSyncMappingSchema, {
      description: 'How columns map to Knock fields.',
    }),
    name: Type.String({
      description:
        'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    primary_key_column: Type.Optional(
      Type.Union([
        Type.String({ description: 'The column that uniquely identifies each row.' }),
        Type.Null(),
      ]),
    ),
    publish_error: Type.Optional(
      Type.Union([
        Type.String({ description: "Why the last publish didn't go live, when it failed." }),
        Type.Null(),
      ]),
    ),
    sha: Type.String({ description: "The SHA hash of the sync's definition. (read-only)." }),
    source: Type.Optional(WarehouseSyncSourceSchema),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('publishing'),
        Type.Literal('delivery_failed'),
        Type.Literal('paused'),
        Type.Literal('needs_attention'),
        Type.Literal('live'),
      ],
      { description: 'The status of the sync.' },
    ),
    target: Type.Optional(WarehouseSyncTargetSchema),
    target_type: Type.Union(
      [
        Type.Literal('user'),
        Type.Literal('tenant'),
        Type.Literal('object'),
        Type.Literal('static_audience_membership'),
        Type.Literal('subscription'),
      ],
      { description: "What each row becomes in Knock. Can't change after creation." },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the returned version was saved. (read-only).',
    }),
    version_id: Type.String({
      format: 'uuid',
      description:
        'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
    }),
    warehouse_key: Type.String({
      description: "The key of the warehouse the sync reads from. Can't change after creation.",
    }),
  },
  {
    ref: 'WarehouseSync',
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
  },
)

export type WarehouseSync = Static<typeof WarehouseSyncSchema>

export const GoalResourceAttachmentSchema = Type.Object(
  {
    attribution_window_days: Type.Integer({
      minimum: 1,
      maximum: 30,
      description:
        'The number of days after a message is sent in which a goal completion is attributed to it.',
    }),
    goal_key: Type.String({ description: 'The key of the attached goal.' }),
    resource_key: Type.String({ description: 'The key of the workflow, guide, or broadcast.' }),
    resource_type: Type.Union(
      [Type.Literal('workflow'), Type.Literal('guide'), Type.Literal('broadcast')],
      { description: 'The type of resource the goal is attached to.' },
    ),
  },
  {
    ref: 'GoalResourceAttachment',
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
  },
)

export type GoalResourceAttachment = Static<typeof GoalResourceAttachmentSchema>

export const VariableSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the variable.' }), Type.Null()]),
    ),
    environment_values: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
        description:
          'A map of environment slugs to their override values. Only present for project-scoped responses.',
      }),
    ),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the variable was created.',
    }),
    key: Type.String({ description: 'The key of the variable.' }),
    type: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('secret')], {
        description: 'The type of the variable.',
        default: 'public',
      }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the variable was last updated.',
    }),
    value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The default value of the variable. For secret variables, this is obfuscated.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Variable',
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
  },
)

export type Variable = Static<typeof VariableSchema>

export const PaginatedVariableResponseSchema = Type.Object(
  {
    entries: Type.Array(VariableSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedVariableResponse',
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
  },
)

export type PaginatedVariableResponse = Static<typeof PaginatedVariableResponseSchema>

export const WarehouseSchema = Type.Object(
  {
    connection_error: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
        }),
        Type.Null(),
      ]),
    ),
    connection_settings: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
        }),
        Type.Null(),
      ]),
    ),
    connection_status: Type.Union(
      [
        Type.Literal('not_configured'),
        Type.Literal('key_not_installed'),
        Type.Literal('failed'),
        Type.Literal('connecting'),
        Type.Literal('untested'),
        Type.Literal('connected'),
      ],
      { description: "The status of the warehouse's connection." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the warehouse was created.',
    }),
    key: Type.String({ description: 'The unique key of the warehouse.' }),
    last_tested_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the connection was last tested.' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the warehouse.' }),
    type: Type.Union(
      [
        Type.Literal('redshift'),
        Type.Literal('snowflake'),
        Type.Literal('postgres'),
        Type.Literal('bigquery'),
      ],
      { description: 'The type of data warehouse.' },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the warehouse was last updated.',
    }),
  },
  {
    ref: 'Warehouse',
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
  },
)

export type Warehouse = Static<typeof WarehouseSchema>

export const DetachGoalResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the detach operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'DetachGoalResponse',
    description: 'The response from detaching a goal.',
    examples: [{ result: 'success' }],
  },
)

export type DetachGoalResponse = Static<typeof DetachGoalResponseSchema>

export const WrappedTranslationResponseSchema = Type.Object(
  { translation: TranslationSchema },
  {
    ref: 'WrappedTranslationResponse',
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
  },
)

export type WrappedTranslationResponse = Static<typeof WrappedTranslationResponseSchema>

export const WorkflowBranchStepBranchSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'A set of conditions to be evaluated for this branch.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the branch.',
        examples: ['The name of the branch.'],
      }),
    ),
    steps: Type.Optional(
      Type.Array(WorkflowStepSchema, {
        description: 'A list of steps that will be executed if the branch is chosen.',
      }),
    ),
    terminates: Type.Optional(
      Type.Boolean({
        description:
          'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'WorkflowBranchStepBranch',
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
  },
)

export type WorkflowBranchStepBranch = Static<typeof WorkflowBranchStepBranchSchema>

export const WrappedEmailLayoutRequestRequestSchema = Type.Object(
  { email_layout: EmailLayoutRequestSchema },
  {
    ref: 'WrappedEmailLayoutRequestRequest',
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
  },
)

export type WrappedEmailLayoutRequestRequest = Static<typeof WrappedEmailLayoutRequestRequestSchema>

export const ChannelGroupRuleRequestSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.String({ description: 'The key of the channel this rule applies to.' }),
    index: Type.Optional(
      Type.Integer({ description: 'The order index of this rule within the channel group.' }),
    ),
    operator: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('equal_to'),
            Type.Literal('not_equal_to'),
            Type.Literal('greater_than'),
            Type.Literal('less_than'),
            Type.Literal('greater_than_or_equal_to'),
            Type.Literal('less_than_or_equal_to'),
            Type.Literal('contains'),
            Type.Literal('not_contains'),
            Type.Literal('contains_all'),
            Type.Literal('not_contains_all'),
            Type.Literal('is_timestamp_before'),
            Type.Literal('is_timestamp_on_or_after'),
            Type.Literal('is_timestamp_between'),
            Type.Literal('is_between'),
            Type.Literal('empty'),
            Type.Literal('not_empty'),
            Type.Literal('exists'),
            Type.Literal('not_exists'),
            Type.Literal('is_timestamp'),
            Type.Literal('is_timestamp_before_now'),
            Type.Literal('is_timestamp_on_or_after_now'),
            Type.Literal('is_audience_member'),
            Type.Literal('is_not_audience_member'),
            Type.Literal('is_in_random_cohort'),
          ],
          {
            description:
              'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
            examples: ['equal_to'],
          },
        ),
        Type.Null(),
      ]),
    ),
    rule_type: Type.Union([Type.Literal('if'), Type.Literal('unless'), Type.Literal('always')], {
      description:
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
    }),
    variable: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChannelGroupRuleRequest',
    description:
      'A rule that determines if a channel should be executed as part of a channel group.',
    examples: [{ channel_key: 'email-channel', index: 0, rule_type: 'always' }],
  },
)

export type ChannelGroupRuleRequest = Static<typeof ChannelGroupRuleRequestSchema>

export const ChannelGroupRequestSchema = Type.Object(
  {
    channel_rules: Type.Optional(
      Type.Array(ChannelGroupRuleRequestSchema, {
        description: 'Rules for determining which channels should be used.',
      }),
    ),
    channel_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app'),
        Type.Literal('in_app_feed'),
        Type.Literal('in_app_guide'),
        Type.Literal('sms'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('http'),
      ],
      { description: 'The type of channels contained in this group.' },
    ),
    name: Type.String({ description: 'The human-readable name of the channel group.' }),
    operator: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description:
          "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
      }),
    ),
    visible_in: Type.Optional(
      Type.Array(Type.Union([Type.Literal('workflow'), Type.Literal('broadcast')]), {
        description:
          'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
      }),
    ),
  },
  {
    ref: 'ChannelGroupRequest',
    description: 'A request to create or update a channel group.',
    examples: [
      {
        channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
        channel_type: 'push',
        name: 'Push Notification Group',
        operator: 'any',
      },
    ],
  },
)

export type ChannelGroupRequest = Static<typeof ChannelGroupRequestSchema>

export const WrappedChannelGroupRequestRequestSchema = Type.Object(
  { channel_group: ChannelGroupRequestSchema },
  {
    ref: 'WrappedChannelGroupRequestRequest',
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
  },
)

export type WrappedChannelGroupRequestRequest = Static<
  typeof WrappedChannelGroupRequestRequestSchema
>

export const StaticAudienceSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the audience was created.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'A description of the audience.' }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the audience exists.',
    }),
    key: Type.String({ description: 'The unique key of the audience.' }),
    name: Type.String({ description: 'The name of the audience.' }),
    sha: Type.Optional(
      Type.Union([Type.String({ description: 'The SHA hash of the audience data.' }), Type.Null()]),
    ),
    type: Type.Literal('static', {
      description: 'The type of audience. Always `static` for static audiences.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the audience was last updated.',
    }),
  },
  {
    ref: 'StaticAudience',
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
  },
)

export type StaticAudience = Static<typeof StaticAudienceSchema>

export const DynamicAudienceSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the audience was created.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'A description of the audience.' }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the audience exists.',
    }),
    key: Type.String({ description: 'The unique key of the audience.' }),
    name: Type.String({ description: 'The name of the audience.' }),
    segments: Type.Array(
      Type.Object({
        conditions: Type.Array(AudienceConditionSchema, {
          description: 'A list of conditions within this segment, joined by AND.',
        }),
      }),
      {
        description:
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
      },
    ),
    sha: Type.Optional(
      Type.Union([Type.String({ description: 'The SHA hash of the audience data.' }), Type.Null()]),
    ),
    type: Type.Literal('dynamic', {
      description: 'The type of audience. Always `dynamic` for dynamic audiences.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the audience was last updated.',
    }),
  },
  {
    ref: 'DynamicAudience',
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
  },
)

export type DynamicAudience = Static<typeof DynamicAudienceSchema>

export const AudienceSchema = Type.Union(
  [
    Type.Intersect([StaticAudienceSchema, Type.Object({ type: Type.Literal('static') })]),
    Type.Intersect([DynamicAudienceSchema, Type.Object({ type: Type.Literal('dynamic') })]),
  ],
  {
    ref: 'Audience',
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
  },
)

export type Audience = Static<typeof AudienceSchema>

export const PaginatedAudienceResponseSchema = Type.Object(
  {
    entries: Type.Array(AudienceSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedAudienceResponse',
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
  },
)

export type PaginatedAudienceResponse = Static<typeof PaginatedAudienceResponseSchema>

export const RequestTemplateQueryParamsSchema = Type.Union(
  [
    Type.String({
      description:
        'A template string that should resolve to a JSON object representing the query params.',
      examples: ['{{ data.request_query_params }}'],
    }),
    Type.Array(
      Type.Object({
        key: Type.String({ description: 'The key of the query param.', examples: ['key'] }),
        value: Type.String({ description: 'The value of the query param.', examples: ['value'] }),
      }),
      {
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        examples: [[{ key: 'key', value: 'value' }]],
      },
    ),
  ],
  {
    ref: 'RequestTemplateQueryParams',
    description:
      'The query params of the request. Can be a template string or a list of key-value pairs.',
    examples: [[{ key: 'key', value: 'value' }]],
  },
)

export type RequestTemplateQueryParams = Static<typeof RequestTemplateQueryParamsSchema>

export const EnvironmentDefaultsPreferenceSetSchema = Type.Union([
  Type.Object(
    {
      categories: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          },
        ),
      ),
      channel_types: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
          },
        ),
      ),
      channels: Type.Optional(
        Type.Object(
          {},
          { description: 'A map of channel ID to a boolean or an object containing `conditions`.' },
        ),
      ),
      commercial_subscribed: Type.Optional(
        Type.Union([Type.Boolean(), Type.Object({})], {
          description:
            'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
        }),
      ),
      workflows: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          },
        ),
      ),
    },
    {
      ref: 'EnvironmentDefaultsPreferenceSet',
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
    },
  ),
  Type.Null(),
])

export type EnvironmentDefaultsPreferenceSet = Static<typeof EnvironmentDefaultsPreferenceSetSchema>

export const WarehouseSyncRunSchema = Type.Object(
  {
    ended_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the run ended.' }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Object(
          {
            message: Type.Optional(Type.String({ description: 'What went wrong.' })),
            stage: Type.Optional(
              Type.Union([Type.Literal('extract'), Type.Literal('load'), Type.Literal('apply')], {
                description: 'Where the run failed.',
              }),
            ),
          },
          { description: 'Why the run failed.' },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The ID of the run.' }),
    load_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
        }),
        Type.Null(),
      ]),
    ),
    records_errored: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'How many rows failed before reaching Knock.' }),
        Type.Null(),
      ]),
    ),
    records_processed: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'How many changed rows were read from the warehouse.' }),
        Type.Null(),
      ]),
    ),
    rows_applied: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'How many rows were applied in Knock.' }),
        Type.Null(),
      ]),
    ),
    rows_failed: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'How many rows failed to apply in Knock.' }),
        Type.Null(),
      ]),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the run started.' }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('completed_with_errors'),
        Type.Literal('failed'),
      ],
      { description: 'The status of the run.' },
    ),
    submitted_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the run was queued.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WarehouseSyncRun',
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
  },
)

export type WarehouseSyncRun = Static<typeof WarehouseSyncRunSchema>

export const CloneGoalRequestSchema = Type.Object(
  {
    environment: Type.String({ description: 'The destination environment slug.' }),
    key: Type.String({ description: 'The key for the cloned goal.' }),
    name: Type.String({ description: 'The name for the cloned goal.' }),
  },
  {
    ref: 'CloneGoalRequest',
    description: 'The destination key, name, and environment for the cloned goal.',
    examples: [
      { environment: 'production', key: 'trial-conversion-copy', name: 'Trial Conversion Copy' },
    ],
  },
)

export type CloneGoalRequest = Static<typeof CloneGoalRequestSchema>

export const WrappedCloneGoalRequestRequestSchema = Type.Object(
  { clone: CloneGoalRequestSchema },
  {
    ref: 'WrappedCloneGoalRequestRequest',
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
  },
)

export type WrappedCloneGoalRequestRequest = Static<typeof WrappedCloneGoalRequestRequestSchema>

export const CreateEnvironmentRequestSchema = Type.Object(
  {
    hide_pii_data: Type.Optional(
      Type.Boolean({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        default: false,
      }),
    ),
    label_color: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      maxLength: 255,
      description:
        "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
    }),
    preceding_environment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateEnvironmentRequest',
    description: 'A request to create an environment.',
    examples: [
      {
        hide_pii_data: false,
        label_color: '#14B8A7',
        name: 'Staging',
        preceding_environment: 'development',
      },
    ],
  },
)

export type CreateEnvironmentRequest = Static<typeof CreateEnvironmentRequestSchema>

export const WarehouseSyncRequestSchema = Type.Object(
  {
    change_tracking: Type.Optional(WarehouseSyncChangeTrackingSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional description of the sync. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    mappings: Type.Optional(
      Type.Array(WarehouseSyncMappingSchema, { description: 'How columns map to Knock fields.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
    ),
    primary_key_column: Type.Optional(
      Type.Union([
        Type.String({ description: 'The column that uniquely identifies each row.' }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(WarehouseSyncSourceSchema),
    target: Type.Optional(WarehouseSyncTargetSchema),
    target_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('user'),
          Type.Literal('tenant'),
          Type.Literal('object'),
          Type.Literal('static_audience_membership'),
          Type.Literal('subscription'),
        ],
        { description: "What each row becomes in Knock. Can't change after creation." },
      ),
    ),
    version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
      }),
    ),
    warehouse_key: Type.Optional(
      Type.String({
        description: "The key of the warehouse the sync reads from. Can't change after creation.",
      }),
    ),
  },
  {
    ref: 'WarehouseSyncRequest',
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
  },
)

export type WarehouseSyncRequest = Static<typeof WarehouseSyncRequestSchema>

export const WrappedWarehouseSyncRequestResponseSchema = Type.Object(
  { warehouse_sync: WarehouseSyncRequestSchema },
  {
    ref: 'WrappedWarehouseSyncRequestResponse',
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
  },
)

export type WrappedWarehouseSyncRequestResponse = Static<
  typeof WrappedWarehouseSyncRequestResponseSchema
>

export const BroadcastSchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the broadcast was archived.',
        }),
        Type.Null(),
      ]),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of categories that the broadcast belongs to.',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the broadcast was created. (read-only).',
    }),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the broadcast exists. (read-only).',
    }),
    key: Type.String({
      description:
        'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
    }),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the broadcast is scheduled to be sent.',
        }),
        Type.Null(),
      ]),
    ),
    sent_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the broadcast was sent. (read-only).',
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          is_commercial: Type.Optional(
            Type.Boolean({
              description: 'Whether the broadcast is commercial. Defaults to true.',
              examples: [true],
            }),
          ),
          override_preferences: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              examples: [false],
            }),
          ),
        },
        { description: 'A map of broadcast settings.' },
      ),
    ),
    sha: Type.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    status: Type.Union([Type.Literal('draft'), Type.Literal('scheduled'), Type.Literal('sent')], {
      description: 'The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.',
    }),
    steps: Type.Array(
      Type.Union(
        [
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
        ],
        {
          description:
            'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
        },
      ),
      {
        description:
          'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      },
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      }),
    ),
    target_audience_key: Type.Optional(
      Type.String({ description: 'The key of the audience to target for this broadcast.' }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the broadcast was last updated. (read-only).',
    }),
    valid: Type.Boolean({
      description: 'Whether the broadcast and its steps are in a valid state. (read-only).',
    }),
  },
  {
    ref: 'Broadcast',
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
  },
)

export type Broadcast = Static<typeof BroadcastSchema>

export const PaginatedBroadcastResponseSchema = Type.Object(
  {
    entries: Type.Array(BroadcastSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedBroadcastResponse',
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
  },
)

export type PaginatedBroadcastResponse = Static<typeof PaginatedBroadcastResponseSchema>

export const EmailLayoutSchema = Type.Object(
  {
    branding_overrides: Type.Optional(BrandingOverridesSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the email layout was created.',
    }),
    environment: Type.Optional(
      Type.String({ description: 'The environment of the email layout.' }),
    ),
    footer_links: Type.Optional(
      Type.Array(
        Type.Object({
          text: Type.String({ description: 'The text to display as the link.' }),
          url: Type.String({ description: 'The URL to link to.' }),
        }),
        { description: 'A list of one or more items to show in the footer of the email layout.' },
      ),
    ),
    html_layout: Type.String({
      description: 'The complete HTML or MJML content of the email layout.',
    }),
    is_mjml: Type.Optional(
      Type.Boolean({
        description:
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
      }),
    ),
    key: Type.String({ description: 'The unique key for this email layout.' }),
    name: Type.String({ description: 'The human-readable name of this email layout.' }),
    sha: Type.String({ description: 'The SHA of the email layout.' }),
    text_layout: Type.String({
      description: 'The complete plaintext content of the email layout.',
    }),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when the email layout was last updated.',
      }),
    ),
  },
  {
    ref: 'EmailLayout',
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
  },
)

export type EmailLayout = Static<typeof EmailLayoutSchema>

export const PaginatedEmailLayoutResponseSchema = Type.Object(
  {
    entries: Type.Array(EmailLayoutSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedEmailLayoutResponse',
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
  },
)

export type PaginatedEmailLayoutResponse = Static<typeof PaginatedEmailLayoutResponseSchema>

export const WrappedBroadcastResponseSchema = Type.Object(
  { broadcast: BroadcastSchema },
  {
    ref: 'WrappedBroadcastResponse',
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
  },
)

export type WrappedBroadcastResponse = Static<typeof WrappedBroadcastResponseSchema>

export const RunWorkflowResponseSchema = Type.Object(
  { workflow_run_id: Type.String({ format: 'uuid', description: 'The ID of the workflow run.' }) },
  {
    ref: 'RunWorkflowResponse',
    description: 'A response to a run workflow request.',
    examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
  },
)

export type RunWorkflowResponse = Static<typeof RunWorkflowResponseSchema>

export const ChannelEnvironmentSettingsSchema = Type.Object(
  {
    channel_settings: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for these environment settings.',
    }),
    is_sandbox: Type.Boolean({
      description:
        'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
    }),
    is_valid: Type.Boolean({
      description:
        'Whether the channel configuration is valid and ready to send messages in this environment.',
    }),
    provider_settings: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChannelEnvironmentSettings',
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
  },
)

export type ChannelEnvironmentSettings = Static<typeof ChannelEnvironmentSettingsSchema>

export const ChannelSchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the channel was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the channel was created.',
    }),
    custom_icon_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: "Optional description of the channel's purpose or usage." }),
        Type.Null(),
      ]),
    ),
    environment_settings: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), ChannelEnvironmentSettingsSchema, {
          description:
            "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The unique identifier for the channel.' }),
    key: Type.String({
      description: 'Unique identifier for the channel within a project (immutable once created).',
    }),
    name: Type.String({ description: 'The human-readable name of the channel.' }),
    provider: Type.String({
      description:
        'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
    }),
    type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app'),
        Type.Literal('in_app_feed'),
        Type.Literal('in_app_guide'),
        Type.Literal('sms'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('http'),
      ],
      { description: 'The type of channel, determining what kind of messages it can send.' },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the channel was last updated.',
    }),
    visible_in: Type.Optional(
      Type.Array(Type.Union([Type.Literal('workflow'), Type.Literal('broadcast')]), {
        description:
          'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
      }),
    ),
  },
  {
    ref: 'Channel',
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
  },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelGroupRuleSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        }),
        Type.Null(),
      ]),
    ),
    channel: ChannelSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the rule was created.',
    }),
    index: Type.Integer({ description: 'The order index of this rule within the channel group.' }),
    operator: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('equal_to'),
            Type.Literal('not_equal_to'),
            Type.Literal('greater_than'),
            Type.Literal('less_than'),
            Type.Literal('greater_than_or_equal_to'),
            Type.Literal('less_than_or_equal_to'),
            Type.Literal('contains'),
            Type.Literal('not_contains'),
            Type.Literal('contains_all'),
            Type.Literal('not_contains_all'),
            Type.Literal('is_timestamp_before'),
            Type.Literal('is_timestamp_on_or_after'),
            Type.Literal('is_timestamp_between'),
            Type.Literal('is_between'),
            Type.Literal('empty'),
            Type.Literal('not_empty'),
            Type.Literal('exists'),
            Type.Literal('not_exists'),
            Type.Literal('is_timestamp'),
            Type.Literal('is_timestamp_before_now'),
            Type.Literal('is_timestamp_on_or_after_now'),
            Type.Literal('is_audience_member'),
            Type.Literal('is_not_audience_member'),
            Type.Literal('is_in_random_cohort'),
          ],
          {
            description:
              'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
            examples: ['equal_to'],
          },
        ),
        Type.Null(),
      ]),
    ),
    rule_type: Type.Union([Type.Literal('if'), Type.Literal('unless'), Type.Literal('always')], {
      description:
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the rule was last updated.',
    }),
    variable: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChannelGroupRule',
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
  },
)

export type ChannelGroupRule = Static<typeof ChannelGroupRuleSchema>

export const WrappedAudienceResponseSchema = Type.Object(
  { audience: AudienceSchema },
  {
    ref: 'WrappedAudienceResponse',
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
  },
)

export type WrappedAudienceResponse = Static<typeof WrappedAudienceResponseSchema>

export const ArchiveWebhookResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveWebhookResponse',
    description: 'The response from archiving a webhook.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveWebhookResponse = Static<typeof ArchiveWebhookResponseSchema>

export const CommitSchema = Type.Object(
  {
    author: Type.Object(
      {
        email: Type.String({ description: 'The email address of the commit author.' }),
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the commit author.' }), Type.Null()]),
        ),
      },
      {
        description: 'The author of the commit.',
        examples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
      },
    ),
    commit_message: Type.Optional(
      Type.String({ description: 'The optional message about the commit.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the commit was created.',
    }),
    environment: Type.String({
      description: 'The environment of the commit.',
      examples: ['development'],
    }),
    id: Type.String({ format: 'uuid', description: 'The unique identifier for the commit.' }),
    promote_group_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
      }),
      Type.Null(),
    ]),
    promoted_from_commit_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
      }),
      Type.Null(),
    ]),
    resource: Type.Object(
      {
        identifier: Type.String({ description: 'The unique identifier for the resource.' }),
        metadata: Type.Optional(
          Type.Union([
            Type.Union([TranslationCommitResourceMetadataSchema], {
              description:
                'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
            }),
            Type.Null(),
          ]),
        ),
        type: Type.Union(
          [
            Type.Literal('audience'),
            Type.Literal('email_layout'),
            Type.Literal('guide'),
            Type.Literal('message_type'),
            Type.Literal('partial'),
            Type.Literal('reusable_request'),
            Type.Literal('translation'),
            Type.Literal('workflow'),
          ],
          { description: 'The type of the resource object.', examples: ['workflow'] },
        ),
      },
      {
        description: 'The resource object associated with the commit.',
        examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
      },
    ),
  },
  {
    ref: 'Commit',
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
  },
)

export type Commit = Static<typeof CommitSchema>

export const RevertCommitResponseSchema = Type.Object(
  { commit: CommitSchema },
  {
    ref: 'RevertCommitResponse',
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
  },
)

export type RevertCommitResponse = Static<typeof RevertCommitResponseSchema>

export const PreviewPartialResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The rendered partial content. Present when result is `success`.',
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            field: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The partial field that caused the error, if available.',
                }),
                Type.Null(),
              ]),
            ),
            message: Type.String({ description: 'A human-readable description of the error.' }),
          }),
          {
            description:
              'A list of errors encountered during rendering. Present when result is `error`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'The result of the preview.',
    }),
    type: Type.Union(
      [Type.Literal('html'), Type.Literal('text'), Type.Literal('json'), Type.Literal('markdown')],
      { description: 'The partial type that was rendered.' },
    ),
  },
  {
    ref: 'PreviewPartialResponse',
    description: 'A response to a partial preview request.',
    examples: [{ content: '<p>Hello, Jane!</p>', result: 'success', type: 'html' }],
  },
)

export type PreviewPartialResponse = Static<typeof PreviewPartialResponseSchema>

export const ItemSchemaPropertySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the property.' }), Type.Null()]),
    ),
    item_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The referenced item type when the property stores an item reference.',
        }),
        Type.Null(),
      ]),
    ),
    key: Type.String({ description: 'The property key.' }),
    preview_text: Type.Optional(
      Type.Union([Type.String({ description: 'The property preview text.' }), Type.Null()]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({ description: 'The primitive or referenced item type for the property.' }),
        Type.Null(),
      ]),
    ),
    visible: Type.Optional(
      Type.Boolean({ description: 'Whether the property is visible in the schema management UI.' }),
    ),
  },
  {
    ref: 'ItemSchemaProperty',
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
  },
)

export type ItemSchemaProperty = Static<typeof ItemSchemaPropertySchema>

export const ItemSchemaSchema = Type.Object(
  {
    item_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The object collection key. Only present for object schemas.' }),
        Type.Null(),
      ]),
    ),
    item_type: Type.Union([Type.Literal('user'), Type.Literal('tenant'), Type.Literal('object')], {
      description: 'The item type the schema applies to.',
    }),
    properties: Type.Array(ItemSchemaPropertySchema, {
      description: 'The managed properties for the schema.',
    }),
  },
  {
    ref: 'ItemSchema',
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
  },
)

export type ItemSchema = Static<typeof ItemSchemaSchema>

export const PaginatedWarehouseSyncRunResponseSchema = Type.Object(
  {
    entries: Type.Array(WarehouseSyncRunSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedWarehouseSyncRunResponse',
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
  },
)

export type PaginatedWarehouseSyncRunResponse = Static<
  typeof PaginatedWarehouseSyncRunResponseSchema
>

export const BroadcastSendRequestSchema = Type.Object(
  {
    send_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
        examples: ['2024-03-20T10:00:00Z'],
      }),
    ),
  },
  {
    ref: 'BroadcastSendRequest',
    description: 'A request to send or schedule a broadcast.',
    examples: [{ send_at: '2024-03-20T10:00:00Z' }],
  },
)

export type BroadcastSendRequest = Static<typeof BroadcastSendRequestSchema>

export const PaginatedWebhookResponseSchema = Type.Object(
  {
    entries: Type.Array(WebhookSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedWebhookResponse',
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
  },
)

export type PaginatedWebhookResponse = Static<typeof PaginatedWebhookResponseSchema>

export const TagSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional hex color for the tag (e.g. #3B82F6).' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the tag was created.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the tag.' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The unique name of the tag within a project.' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the tag was last updated.',
    }),
  },
  {
    ref: 'Tag',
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
  },
)

export type Tag = Static<typeof TagSchema>

export const WarehouseSyncSettingsRequestSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether the sync runs on its schedule.' })),
    frequency_minutes: Type.Optional(
      Type.Union(
        [
          Type.Literal(10),
          Type.Literal(15),
          Type.Literal(60),
          Type.Literal(360),
          Type.Literal(720),
          Type.Literal(1440),
        ],
        { description: 'How often the sync runs, in minutes.' },
      ),
    ),
  },
  {
    ref: 'WarehouseSyncSettingsRequest',
    description:
      "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
    examples: [{ enabled: false, frequency_minutes: 1440 }],
  },
)

export type WarehouseSyncSettingsRequest = Static<typeof WarehouseSyncSettingsRequestSchema>

export const WrappedGuideRequestRequestSchema = Type.Object(
  { guide: GuideRequestSchema },
  {
    ref: 'WrappedGuideRequestRequest',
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
  },
)

export type WrappedGuideRequestRequest = Static<typeof WrappedGuideRequestRequestSchema>

export const AuditLogActorSchema = Type.Union([
  Type.Object(
    {
      email: Type.String({ description: 'The email address of the user.' }),
      id: Type.String({ format: 'uuid', description: 'The unique identifier for the user.' }),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'The name of the user.' }), Type.Null()]),
      ),
    },
    {
      ref: 'AuditLogActor',
      description: 'The Knock user who performed the action.',
      examples: [
        {
          email: 'ada@example.com',
          id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
          name: 'Ada Lovelace',
        },
      ],
    },
  ),
  Type.Null(),
])

export type AuditLogActor = Static<typeof AuditLogActorSchema>

export const BranchSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the branch was created.',
    }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the branch was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    last_commit_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of the most-recent commit in the branch.',
        }),
        Type.Null(),
      ]),
    ),
    slug: Type.String({
      description: 'A unique slug for the branch. Cannot exceed 255 characters.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the branch was last updated.',
    }),
  },
  {
    ref: 'Branch',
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
  },
)

export type Branch = Static<typeof BranchSchema>

export const BroadcastRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of categories that the broadcast belongs to.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    name: Type.String({
      description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
    }),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the broadcast is scheduled to be sent.',
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          is_commercial: Type.Optional(
            Type.Boolean({
              description: 'Whether the broadcast is commercial. Defaults to true.',
              examples: [true],
            }),
          ),
          override_preferences: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              examples: [false],
            }),
          ),
        },
        { description: 'A map of broadcast settings.' },
      ),
    ),
    steps: Type.Array(
      Type.Union(
        [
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
        ],
        {
          description:
            'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
        },
      ),
      {
        description:
          'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      },
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      }),
    ),
    target_audience_key: Type.Optional(
      Type.String({ description: 'The key of the audience to target for this broadcast.' }),
    ),
  },
  {
    ref: 'BroadcastRequest',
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
  },
)

export type BroadcastRequest = Static<typeof BroadcastRequestSchema>

export const WrappedBroadcastRequestRequestSchema = Type.Object(
  { broadcast: BroadcastRequestSchema },
  {
    ref: 'WrappedBroadcastRequestRequest',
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
  },
)

export type WrappedBroadcastRequestRequest = Static<typeof WrappedBroadcastRequestRequestSchema>

export const SourceProviderResponseSchema = Type.Object(
  {
    default_action_mappings: Type.Optional(
      Type.Array(
        Type.Object({
          action_parameters: Type.Any({ description: 'Action-specific data paths and options.' }),
          action_type: Type.Union(
            [
              Type.Literal('workflows_trigger'),
              Type.Literal('users_identify'),
              Type.Literal('users_delete'),
              Type.Literal('objects_set'),
              Type.Literal('objects_delete'),
              Type.Literal('objects_subscribe'),
              Type.Literal('objects_unsubscribe'),
              Type.Literal('tenants_set'),
              Type.Literal('tenants_delete'),
              Type.Literal('audiences_add_member'),
              Type.Literal('audiences_remove_member'),
            ],
            { description: 'The action performed when the mapping matches a source event.' },
          ),
          event_type: Type.String({ description: 'Event type to match.' }),
        }),
        {
          description:
            'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
        },
      ),
    ),
    default_settings: Type.Object(
      {
        enforce_verification: Type.Boolean({
          description: 'Whether the source should enforce webhook verification.',
        }),
        event_type_path: Type.String({ description: 'Path to find the event type from the data.' }),
        idempotency_key_path: Type.Optional(
          Type.Union([
            Type.String({ description: 'Path to find the idempotency key from the data.' }),
            Type.Null(),
          ]),
        ),
        preprocessing_script: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Object({
                  language: Type.Literal('javascript', { description: 'Script language.' }),
                  source: Type.String({ description: 'Verification script source code.' }),
                }),
              ],
              {
                description:
                  'Verification script source code. Only present when `include` contains `preprocessing_script`.',
              },
            ),
            Type.Null(),
          ]),
        ),
        timestamp_path: Type.Optional(
          Type.Union([
            Type.String({ description: 'Path to find the timestamp from the data.' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Default source settings for this provider.' },
    ),
    example_payloads: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Record(
              Type.String(),
              Type.Array(
                Type.Object({
                  body: Type.Optional(
                    Type.Union([Type.Any({ description: 'Example payload body.' }), Type.Null()]),
                  ),
                  headers: Type.Optional(
                    Type.Union([
                      Type.Any({ description: 'Example payload headers.' }),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
              { description: 'Example payloads keyed by event type.' },
            ),
          ],
          {
            description:
              'Example payloads keyed by event type. Only present when `include` contains `example_payloads`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    key: Type.String({ description: 'Provider key.' }),
    provider: Type.Object(
      {
        branding: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Object({
                  colors: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Object({
                          primary: Type.String({ description: 'Primary brand color.' }),
                          secondary: Type.String({ description: 'Secondary brand color.' }),
                        }),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  icon_image: Type.String({ description: 'Provider icon image URL or path.' }),
                  wordmark_images: Type.Object({
                    dark: Type.String({
                      description: 'Wordmark image URL or path for dark backgrounds.',
                    }),
                    light: Type.String({
                      description: 'Wordmark image URL or path for light backgrounds.',
                    }),
                  }),
                }),
              ],
              {
                description:
                  'Provider branding assets. Only present when `include` contains `branding`.',
              },
            ),
            Type.Null(),
          ]),
        ),
        categories: Type.Array(
          Type.Union([
            Type.Literal('Billing'),
            Type.Literal('Infrastructure'),
            Type.Literal('Analytics'),
            Type.Literal('CRM'),
            Type.Literal('Ecommerce'),
            Type.Literal('Communications'),
            Type.Literal('Identity'),
          ]),
          { description: 'Provider categories for filtering and grouping.' },
        ),
        description: Type.String({ description: 'Provider display description.' }),
        knock_tutorial_url: Type.Optional(
          Type.Union([
            Type.String({ description: 'Knock tutorial URL for setting up the provider.' }),
            Type.Null(),
          ]),
        ),
        name: Type.String({ description: 'Provider display name.' }),
        webhook_config_deep_link: Type.Optional(
          Type.Union([
            Type.String({ description: 'Provider webhook configuration URL.' }),
            Type.Null(),
          ]),
        ),
        webhook_docs_url: Type.String({ description: 'Provider webhook documentation URL.' }),
        website_url: Type.Union([
          Type.String({ description: 'Provider website URL.' }),
          Type.Null(),
        ]),
      },
      { description: 'Provider display metadata.' },
    ),
    static_fields: Type.Optional(
      Type.Any({
        description:
          'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
      }),
    ),
    version: Type.String({ description: 'Provider version.' }),
  },
  {
    ref: 'SourceProviderResponse',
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
  },
)

export type SourceProviderResponse = Static<typeof SourceProviderResponseSchema>

export const RequestTemplateHeadersArraySchema = Type.Array(
  Type.Object({
    key: Type.String({ description: 'The key of the header.', examples: ['X-API-Key'] }),
    value: Type.String({ description: 'The value of the header.', examples: ['1234567890'] }),
  }),
  {
    ref: 'RequestTemplateHeadersArray',
    description:
      'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
    examples: [[{ key: 'X-API-Key', value: '1234567890' }]],
  },
)

export type RequestTemplateHeadersArray = Static<typeof RequestTemplateHeadersArraySchema>

export const PaginatedTranslationResponseSchema = Type.Object(
  {
    entries: Type.Array(TranslationSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedTranslationResponse',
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
  },
)

export type PaginatedTranslationResponse = Static<typeof PaginatedTranslationResponseSchema>

export const PaginatedBranchResponseSchema = Type.Object(
  {
    entries: Type.Array(BranchSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedBranchResponse',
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
  },
)

export type PaginatedBranchResponse = Static<typeof PaginatedBranchResponseSchema>

export const SourceRehearseRequestSchema = Type.Object(
  {
    payload: Type.Any({
      description:
        "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
    }),
  },
  {
    ref: 'SourceRehearseRequest',
    description: 'Request body for rehearsing a source event.',
    examples: [
      {
        payload: {
          body: { event: 'order.created', order_id: 'ord_123' },
          headers: { 'content-type': 'application/json' },
        },
      },
    ],
  },
)

export type SourceRehearseRequest = Static<typeof SourceRehearseRequestSchema>

export const PreferenceCenterRequestSchema = Type.Object(
  {
    config: Type.Object({}, { description: 'The preference center configuration document.' }),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
    ),
  },
  {
    ref: 'PreferenceCenterRequest',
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
  },
)

export type PreferenceCenterRequest = Static<typeof PreferenceCenterRequestSchema>

export const SourceRequestSchema = Type.Object(
  {
    custom_image_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional URL for a custom image representing the source.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the source.' }),
        Type.Null(),
      ]),
    ),
    environment_settings: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            mappings: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    action_parameters: Type.Optional(
                      Type.Union([
                        Type.Any({
                          description: 'The action-specific parameters for the mapping.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    action_type: Type.Union(
                      [
                        Type.Literal('workflows_trigger'),
                        Type.Literal('users_identify'),
                        Type.Literal('users_delete'),
                        Type.Literal('objects_set'),
                        Type.Literal('objects_delete'),
                        Type.Literal('objects_subscribe'),
                        Type.Literal('objects_unsubscribe'),
                        Type.Literal('tenants_set'),
                        Type.Literal('tenants_delete'),
                        Type.Literal('audiences_add_member'),
                        Type.Literal('audiences_remove_member'),
                      ],
                      {
                        description:
                          'The action that is performed when this mapping matches a source event.',
                      },
                    ),
                    active: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
                      }),
                    ),
                    event_type: Type.String({
                      description: 'The decoded event type that triggers the action.',
                    }),
                    is_deleted: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether to delete the mapping. Workflow trigger mappings must be marked deleted before they can be removed.',
                      }),
                    ),
                  },
                  { description: 'An action mapping to configure for a source event.' },
                ),
                {
                  description:
                    'Event action mappings to configure for this source in the environment.',
                },
              ),
            ),
            settings: Type.Optional(
              Type.Object(
                {
                  enforce_verification: Type.Optional(Type.Boolean()),
                  event_type_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  idempotency_key_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  preprocess_script: Type.Optional(
                    Type.Union([
                      Type.Union([SourcePreprocessScriptSchema], {
                        description:
                          'The preprocess script to configure for this source environment.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  timestamp_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                },
                { description: 'Writable source settings for this environment.' },
              ),
            ),
          },
          { description: 'Environment-specific source settings to configure.' },
        ),
        { description: 'Per-environment settings keyed by environment slug.' },
      ),
    ),
    name: Type.String({ description: 'The human-readable name of the source.' }),
    preconfigured_provider: Type.Optional(
      Type.String({
        description:
          'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
      }),
    ),
  },
  {
    ref: 'SourceRequest',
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
  },
)

export type SourceRequest = Static<typeof SourceRequestSchema>

export const WrappedSourceRequestRequestSchema = Type.Object(
  { source: SourceRequestSchema },
  {
    ref: 'WrappedSourceRequestRequest',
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
  },
)

export type WrappedSourceRequestRequest = Static<typeof WrappedSourceRequestRequestSchema>

export const WrappedAudienceRequestRequestSchema = Type.Object(
  { audience: AudienceRequestSchema },
  {
    ref: 'WrappedAudienceRequestRequest',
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
  },
)

export type WrappedAudienceRequestRequest = Static<typeof WrappedAudienceRequestRequestSchema>

export const BroadcastRunResponseSchema = Type.Object(
  {
    broadcast_run_id: Type.String({ format: 'uuid', description: 'The ID of the broadcast run.' }),
    request_id: Type.String({ description: 'The ID of the run request.' }),
  },
  {
    ref: 'BroadcastRunResponse',
    additionalProperties: false,
    description: 'A response to a broadcast run request.',
    examples: [{ broadcast_run_id: '123e4567-e89b-12d3-a456-426614174000', request_id: 'req_123' }],
  },
)

export type BroadcastRunResponse = Static<typeof BroadcastRunResponseSchema>

export const GuideActivationParamsSchema = Type.Union(
  [
    Type.Object(
      {
        status: Type.Boolean({
          description: 'Whether to activate or deactivate the guide.',
          examples: [true],
        }),
      },
      { description: 'A request to activate or deactivate a guide.', examples: [{ status: true }] },
    ),
    Type.Object(
      {
        from: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
            examples: ['2024-03-20T10:00:00Z'],
          }),
        ),
        until: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
            examples: ['2024-03-21T10:00:00Z'],
          }),
        ),
      },
      {
        description:
          'A request to schedule the activation of a guide. At least one of from or until must be provided.',
        examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
      },
    ),
  ],
  {
    ref: 'GuideActivationParams',
    description: 'A request to activate or schedule the activation of a guide.',
    examples: [{ active: true }],
  },
)

export type GuideActivationParams = Static<typeof GuideActivationParamsSchema>

export const PromoteGroupSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([
        Type.Object(
          {
            email: Type.Optional(Type.String()),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'The user who performed the promote.' },
        ),
        Type.Null(),
      ]),
    ),
    commit_count: Type.Integer({
      description: 'The number of commits copied into the destination environment.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the promote happened.',
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the promote group.',
    }),
    source: Type.String({
      description: 'The slug of the environment or branch the commits were promoted from.',
    }),
    source_type: Type.Union([Type.Literal('environment'), Type.Literal('branch')], {
      description: 'Whether the source is an environment or a branch.',
    }),
    to_environment: Type.String({
      description: 'The slug of the environment the commits were promoted to.',
    }),
  },
  {
    ref: 'PromoteGroup',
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
  },
)

export type PromoteGroup = Static<typeof PromoteGroupSchema>

export const PreviewPartialRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Any({
        description:
          'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
      }),
    ),
    layout: Type.Optional(
      Type.Union([
        Type.Object(
          {
            key: Type.Optional(
              Type.Union([
                Type.String({ description: 'The key of an existing email layout to use.' }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
          },
        ),
        Type.Null(),
      ]),
    ),
    partial: PartialRequestSchema,
  },
  {
    ref: 'PreviewPartialRequest',
    description:
      'A request to preview a partial, without requiring a partial to be persisted within Knock.',
    examples: [
      {
        data: { name: 'Jane' },
        partial: { content: '<p>Hello, {{ name }}!</p>', name: 'My Partial', type: 'html' },
      },
    ],
  },
)

export type PreviewPartialRequest = Static<typeof PreviewPartialRequestSchema>

export const WorkflowRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    exit_criteria: Type.Optional(ExitCriteriaSchema),
    name: Type.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: Type.Optional(
      Type.Object(
        {
          is_commercial: Type.Optional(
            Type.Boolean({
              description: 'Whether the workflow is commercial. Defaults to false.',
              examples: [false],
            }),
          ),
          override_preferences: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              examples: [false],
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    steps: Type.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: Type.Optional(
      Type.Any({
        description:
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      }),
    ),
    trigger_events: Type.Optional(
      Type.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('every_trigger'),
          Type.Literal('once_per_recipient'),
          Type.Literal('once_per_recipient_per_tenant'),
        ],
        {
          description:
            'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
          examples: ['every_trigger'],
        },
      ),
    ),
  },
  {
    ref: 'WorkflowRequest',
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
  },
)

export type WorkflowRequest = Static<typeof WorkflowRequestSchema>

export const WrappedWorkflowRequestRequestSchema = Type.Object(
  { workflow: WorkflowRequestSchema },
  {
    ref: 'WrappedWorkflowRequestRequest',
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
  },
)

export type WrappedWorkflowRequestRequest = Static<typeof WrappedWorkflowRequestRequestSchema>

export const ArchiveReusableRequestResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveReusableRequestResponse',
    description: 'The response from archiving a reusable request.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveReusableRequestResponse = Static<typeof ArchiveReusableRequestResponseSchema>

export const TagRequestSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional hex color for the tag (e.g. #3B82F6).' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the tag.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TagRequest',
    description:
      'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
    examples: [{ color: '#3B82F6', description: 'Billing-related workflows' }],
  },
)

export type TagRequest = Static<typeof TagRequestSchema>

export const SourceLogActionSchema = Type.Object(
  {
    action_parameters: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The configured mapping parameters used to derive the action payload.',
        }),
        Type.Null(),
      ]),
    ),
    action_payload: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The parsed values generated from the mapping parameters for this action.',
        }),
        Type.Null(),
      ]),
    ),
    action_result: Type.Optional(
      Type.Union([Type.Any({ description: 'The result returned by the action.' }), Type.Null()]),
    ),
    action_status: Type.Optional(
      Type.Union([Type.String({ description: 'The status of the action.' }), Type.Null()]),
    ),
    action_type: Type.Optional(
      Type.String({ description: 'The type of action that was executed.' }),
    ),
    id: Type.String({ description: 'The action log ID.' }),
    inserted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the action log was created.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SourceLogAction',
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
  },
)

export type SourceLogAction = Static<typeof SourceLogActionSchema>

export const SourceLogSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(SourceLogActionSchema, {
        description:
          'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
        }),
        Type.Null(),
      ]),
    ),
    event: Type.String({ description: 'The decoded source event name.' }),
    id: Type.String({ description: 'The source log ID.' }),
    inserted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the source log was created.',
        }),
        Type.Null(),
      ]),
    ),
    preprocess_output: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The output returned by the preprocess script.' }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
        }),
        Type.Null(),
      ]),
    ),
    verification_status: Type.Optional(
      Type.Union([
        Type.String({ description: 'The verification status for the received event.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SourceLog',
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
  },
)

export type SourceLog = Static<typeof SourceLogSchema>

export const WrappedWarehouseSyncResponseSchema = Type.Object(
  { warehouse_sync: WarehouseSyncSchema },
  {
    ref: 'WrappedWarehouseSyncResponse',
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
  },
)

export type WrappedWarehouseSyncResponse = Static<typeof WrappedWarehouseSyncResponseSchema>

export const ArchiveAssetResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveAssetResponse',
    description: 'The response from archiving an asset.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveAssetResponse = Static<typeof ArchiveAssetResponseSchema>

export const HeadlessAccountClaimRequestSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        'The email of the person who will own the account. Only they can finish the claim.',
    }),
  },
  {
    ref: 'HeadlessAccountClaimRequest',
    description: 'The person an agent wants to hand a headless account to.',
    examples: [{ email: 'founder@example.com' }],
  },
)

export type HeadlessAccountClaimRequest = Static<typeof HeadlessAccountClaimRequestSchema>

export const AssetCreateRequestSchema = Type.Object(
  {
    filename: Type.String({ description: 'The display name for this asset.' }),
    key: Type.String({
      description: 'The storage key from the upload request. The file must already be uploaded.',
    }),
  },
  {
    ref: 'AssetCreateRequest',
    description: 'Records a library asset for a key returned by an upload request.',
    examples: [
      { filename: 'logo.png', key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png' },
    ],
  },
)

export type AssetCreateRequest = Static<typeof AssetCreateRequestSchema>

export const RequestTemplateQueryParamsArraySchema = Type.Array(
  Type.Object({
    key: Type.String({ description: 'The key of the query param.', examples: ['key'] }),
    value: Type.String({ description: 'The value of the query param.', examples: ['value'] }),
  }),
  {
    ref: 'RequestTemplateQueryParamsArray',
    description:
      'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
    examples: [[{ key: 'key', value: 'value' }]],
  },
)

export type RequestTemplateQueryParamsArray = Static<typeof RequestTemplateQueryParamsArraySchema>

export const SourceStatusResponseSchema = Type.Object(
  {
    events_count: Type.Integer({
      description: 'The number of source events received in the last 30 days.',
    }),
    last_event_received: Type.Union([
      Type.String({ description: 'The timestamp of the most recently received source event.' }),
      Type.Null(),
    ]),
    mappings_count: Type.Integer({
      description: 'The total number of event action mappings for the source environment.',
    }),
    mappings_requiring_commit: Type.Array(
      Type.Object({
        action_type: Type.Literal('workflows_trigger', {
          description: 'The action that is performed when this mapping matches a source event.',
        }),
        active: Type.Boolean({
          description:
            'Whether the mapping is active. Inactive mappings are skipped during execution.',
        }),
        event_type: Type.String({
          description: 'The decoded event type that triggers the action.',
        }),
        is_deleted: Type.Boolean({ description: 'Whether the mapping is pending deletion.' }),
        resource_key: Type.String({
          description: 'The key of the workflow resource referenced by the mapping.',
        }),
        status: Type.Union([Type.Literal('deleted'), Type.Literal('updated')], {
          description: 'Whether the mapping is pending deletion or update.',
        }),
      }),
      {
        description:
          'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
      },
    ),
  },
  {
    ref: 'SourceStatusResponse',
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
  },
)

export type SourceStatusResponse = Static<typeof SourceStatusResponseSchema>

export const WrappedFeedbackResponseSchema = Type.Object(
  { feedback: FeedbackSchema },
  {
    ref: 'WrappedFeedbackResponse',
    description: 'Wraps the Feedback response under the `feedback` key.',
    examples: [
      {
        feedback: {
          created_at: '2021-01-01T00:00:00Z',
          id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
        },
      },
    ],
  },
)

export type WrappedFeedbackResponse = Static<typeof WrappedFeedbackResponseSchema>

export const PreferenceCategorySchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the preference category was archived.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the preference category was created.',
    }),
    name: Type.String({
      description: 'The unique name of the preference category within a project.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the preference category was last updated.',
    }),
  },
  {
    ref: 'PreferenceCategory',
    description: "A named preference category in a project's catalog.",
    examples: [
      { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
    ],
  },
)

export type PreferenceCategory = Static<typeof PreferenceCategorySchema>

export const CommitAuthorSchema = Type.Object(
  {
    email: Type.String({ description: 'The email address of the commit author.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the commit author.' }), Type.Null()]),
    ),
  },
  {
    ref: 'CommitAuthor',
    description: 'The author of the commit.',
    examples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
  },
)

export type CommitAuthor = Static<typeof CommitAuthorSchema>

export const WrappedWebhookResponseSchema = Type.Object(
  { webhook: WebhookSchema },
  {
    ref: 'WrappedWebhookResponse',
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
  },
)

export type WrappedWebhookResponse = Static<typeof WrappedWebhookResponseSchema>

export const RunWorkflowRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union(
        [
          RecipientReferenceSchema,
          InlineIdentifyUserRequestSchema,
          Type.Union([Type.Any(), Type.Null()]),
        ],
        { description: 'The actor to reference in the the workflow run.' },
      ),
    ),
    cancellation_key: Type.Optional(
      Type.Union([Type.String({ description: 'A key to cancel the workflow run.' }), Type.Null()]),
    ),
    data: Type.Optional(
      Type.Any({
        description:
          "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      }),
    ),
    recipients: Type.Array(
      Type.Union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]),
      {
        description:
          'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
      },
    ),
    step_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        }),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.String({
        description: 'The tenant to associate the workflow run with. Must not contain whitespace.',
      }),
    ),
  },
  {
    ref: 'RunWorkflowRequest',
    description: 'A request to run (test) a workflow.',
    examples: [
      {
        data: { park_id: 1 },
        recipients: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
      },
    ],
  },
)

export type RunWorkflowRequest = Static<typeof RunWorkflowRequestSchema>

export const ListGoalAttachmentsResponseSchema = Type.Object(
  {
    attachments: Type.Array(GoalResourceAttachmentSchema, {
      description: "The goal's attachments in the environment.",
    }),
  },
  {
    ref: 'ListGoalAttachmentsResponse',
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
  },
)

export type ListGoalAttachmentsResponse = Static<typeof ListGoalAttachmentsResponseSchema>

export const ReusableRequestRequestSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([
        Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
          description: 'Conditions that must be met before the request runs.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An internal note about the reusable request.' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'A name for the reusable request.' }), Type.Null()]),
    ),
    settings: ReusableRequestSettingsSchema,
    type: Type.Literal('http_fetch', {
      description: 'The reusable request type. Only http_fetch is supported.',
      examples: ['http_fetch'],
    }),
  },
  {
    ref: 'ReusableRequestRequest',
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
  },
)

export type ReusableRequestRequest = Static<typeof ReusableRequestRequestSchema>

export const MessageTypeSchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the message type was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the message type was created.',
    }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the message type was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({ description: 'The environment of the message type.' }),
    icon_name: Type.Optional(Type.String({ description: 'The icon name of the message type.' })),
    key: Type.String({
      description:
        'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the message type. Must be at maximum 255 characters in length.',
    }),
    owner: Type.Union([Type.Literal('system'), Type.Literal('user')], {
      description: 'The owner of the message type.',
    }),
    preview: Type.String({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: Type.String({
      description: 'The semantic version of the message type.',
      examples: ['1.0.0'],
    }),
    sha: Type.String({ description: 'The SHA hash of the message type.' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the message type was last updated.',
    }),
    valid: Type.Boolean({ description: 'Whether the message type is valid.' }),
    variants: Type.Array(MessageTypeVariantSchema, {
      description: 'The variants of the message type.',
    }),
  },
  {
    ref: 'MessageType',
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
  },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const FeedbackRequestSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Union([
        Type.Object(
          {
            actual: Type.Optional(
              Type.Union([
                Type.String({ description: 'What happened, including any error text.' }),
                Type.Null(),
              ]),
            ),
            expected: Type.Optional(
              Type.Union([
                Type.String({ description: 'What you expected to happen.' }),
                Type.Null(),
              ]),
            ),
            impact: Type.Optional(
              Type.Union([
                Type.String({ description: 'The time spent, retries, or workarounds used.' }),
                Type.Null(),
              ]),
            ),
            model: Type.Optional(
              Type.Union([
                Type.String({ description: 'The name of the model used for the task.' }),
                Type.Null(),
              ]),
            ),
            product: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The Knock product involved, such as workflows or guides.',
                }),
                Type.Null(),
              ]),
            ),
            task: Type.Optional(
              Type.Union([
                Type.String({ description: 'What you were trying to do.' }),
                Type.Null(),
              ]),
            ),
            tool: Type.Optional(
              Type.Union([
                Type.String({ description: 'The tool, command, or endpoint affected.' }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Union([
                Type.String({ description: 'A category such as bug, friction, or feature.' }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
          },
        ),
        Type.Null(),
      ]),
    ),
    message: Type.String({
      maxLength: 10000,
      description: 'Your feedback. Must contain non-whitespace text.',
    }),
  },
  {
    ref: 'FeedbackRequest',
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
  },
)

export type FeedbackRequest = Static<typeof FeedbackRequestSchema>

export const BillingCreditBlockSchema = Type.Object(
  {
    currency: Type.String({
      description: 'The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.',
    }),
    effective_at: Type.Union([
      Type.String({ format: 'date-time', description: 'When the block becomes effective.' }),
      Type.Null(),
    ]),
    expires_at: Type.Union([
      Type.String({ format: 'date-time', description: 'When the block expires.' }),
      Type.Null(),
    ]),
    id: Type.String({ description: 'The Orb credit block id.' }),
    name: Type.String({ description: 'The display name for the credit currency.' }),
    quantity: Type.Number({ description: "The block's original allocation." }),
    remaining: Type.Number({ description: "The block's remaining balance." }),
    status: Type.Union(
      [Type.Literal('active'), Type.Literal('depleted'), Type.Literal('scheduled')],
      {
        description:
          'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
      },
    ),
  },
  {
    ref: 'BillingCreditBlock',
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
  },
)

export type BillingCreditBlock = Static<typeof BillingCreditBlockSchema>

export const BillingUsageRecordSchema = Type.Object(
  {
    amount: Type.String({
      description: 'The billed dollar amount for this metric after credits and adjustments.',
    }),
    credits_applied: Type.Integer({
      description: 'Prepaid credits applied to this metric during the current service period.',
    }),
    metric_id: Type.String({ description: 'The Orb billable metric id.' }),
    name: Type.String({ description: 'The Orb billable metric name.' }),
    pricing_currency: Type.Union([
      Type.String({
        description:
          'The Orb price currency for this line item, used to correlate usage with credit blocks.',
      }),
      Type.Null(),
    ]),
    quantity: Type.Integer({
      description:
        'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
    }),
    quantity_type: Type.Union([Type.Literal('usage'), Type.Literal('credits')], {
      description:
        'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
    }),
  },
  {
    ref: 'BillingUsageRecord',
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
  },
)

export type BillingUsageRecord = Static<typeof BillingUsageRecordSchema>

export const BillingSummarySchema = Type.Object(
  {
    amount_due: Type.String({
      description: 'The amount due on the draft invoice, as a decimal string.',
    }),
    credits: Type.Array(BillingCreditBlockSchema, {
      description:
        'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
    }),
    currency: Type.Union([
      Type.String({ description: 'The invoice currency code, such as USD.' }),
      Type.Null(),
    ]),
    invoice_id: Type.Union([
      Type.String({ description: 'The Orb draft invoice id, if present.' }),
      Type.Null(),
    ]),
    period_end: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The end of the current usage period, hoisted from the first usage line item.',
      }),
      Type.Null(),
    ]),
    period_start: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The start of the current usage period, hoisted from the first usage line item.',
      }),
      Type.Null(),
    ]),
    plan: Type.Object(
      {
        display_name: Type.String({ description: 'The human-readable plan name.' }),
        id: Type.String({ description: 'The unique identifier of the plan.' }),
        type: Type.Union(
          [
            Type.Literal('free'),
            Type.Literal('starter'),
            Type.Literal('growth'),
            Type.Literal('enterprise'),
          ],
          { description: 'The plan type.' },
        ),
      },
      { description: 'The Knock plan currently assigned to the account.' },
    ),
    target_date: Type.String({
      format: 'date',
      description: 'The date the draft invoice is scheduled to be issued.',
    }),
    usage: Type.Array(BillingUsageRecordSchema, {
      description: 'Per-metric usage line items from the draft invoice.',
    }),
  },
  {
    ref: 'BillingSummary',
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
  },
)

export type BillingSummary = Static<typeof BillingSummarySchema>

export const PreviewTemplateResponseSchema = Type.Object(
  {
    content_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app_feed'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('sms'),
      ],
      { description: 'The content type of the preview.' },
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The template field that caused the error, if available.',
                  }),
                  Type.Null(),
                ]),
              ),
              line: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description: 'The line number where the error occurred, if available.',
                  }),
                  Type.Null(),
                ]),
              ),
              message: Type.String({ description: 'A human-readable description of the error.' }),
            },
            {
              description: 'A rendering error with optional location information.',
              examples: [
                {
                  field: 'html_content',
                  line: 1,
                  message: 'Reason: expected end of string, line: 1',
                },
              ],
            },
          ),
          {
            description:
              'A list of errors encountered during rendering. Present when result is "error".',
          },
        ),
        Type.Null(),
      ]),
    ),
    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'The result of the preview.',
    }),
    template: Type.Optional(
      Type.Union(
        [
          EmailTemplateSchema,
          InAppFeedTemplateSchema,
          PushTemplateSchema,
          ChatTemplateSchema,
          SmsTemplateSchema,
        ],
        { description: 'The rendered template, ready to be previewed.' },
      ),
    ),
  },
  {
    ref: 'PreviewTemplateResponse',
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
  },
)

export type PreviewTemplateResponse = Static<typeof PreviewTemplateResponseSchema>

export const SourceLogsResponseSchema = Type.Object(
  {
    entries: Type.Array(SourceLogSchema, {
      description: 'The source logs for the requested source and environment.',
    }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'SourceLogsResponse',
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
  },
)

export type SourceLogsResponse = Static<typeof SourceLogsResponseSchema>

export const SourceRehearseResponseSchema = Type.Object(
  {
    action_logs_count: Type.Integer({
      description: 'The total number of action logs produced by the rehearsal.',
    }),
    errors: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({ field: Type.String(), message: Type.String() }), {
          description: 'Errors returned while rehearsing the source event.',
        }),
        Type.Null(),
      ]),
    ),
    failed_action_logs_count: Type.Integer({
      description: 'The number of failed action logs produced by the rehearsal.',
    }),
    log_id: Type.Union([
      Type.String({ description: 'The ID of the source event log created by the rehearsal.' }),
      Type.Null(),
    ]),
    status: Type.Union([Type.Literal('ok'), Type.Literal('error')], {
      description: 'Whether the rehearsal completed without action errors.',
    }),
    successful_action_logs_count: Type.Integer({
      description: 'The number of successful action logs produced by the rehearsal.',
    }),
  },
  {
    ref: 'SourceRehearseResponse',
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
  },
)

export type SourceRehearseResponse = Static<typeof SourceRehearseResponseSchema>

export const GuideBooleanActivationParamsSchema = Type.Object(
  {
    status: Type.Boolean({
      description: 'Whether to activate or deactivate the guide.',
      examples: [true],
    }),
  },
  {
    ref: 'GuideBooleanActivationParams',
    description: 'A request to activate or deactivate a guide.',
    examples: [{ status: true }],
  },
)

export type GuideBooleanActivationParams = Static<typeof GuideBooleanActivationParamsSchema>

export const ChannelGroupSchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the channel group was archived (soft deleted).',
        }),
        Type.Null(),
      ]),
    ),
    channel_rules: Type.Array(ChannelGroupRuleSchema, {
      description: 'Rules for determining which channels should be used.',
    }),
    channel_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app'),
        Type.Literal('in_app_feed'),
        Type.Literal('in_app_guide'),
        Type.Literal('sms'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('http'),
      ],
      { description: 'The type of channels contained in this group.' },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the channel group was created.',
    }),
    key: Type.String({ description: 'Unique identifier for the channel group within a project.' }),
    name: Type.String({ description: 'The human-readable name of the channel group.' }),
    operator: Type.Union([Type.Literal('any'), Type.Literal('all')], {
      description:
        "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
    }),
    source: Type.Union([Type.Literal('system'), Type.Literal('user')], {
      description: 'Whether this channel group was created by the system or a user.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the channel group was last updated.',
    }),
    visible_in: Type.Optional(
      Type.Array(Type.Union([Type.Literal('workflow'), Type.Literal('broadcast')]), {
        description:
          'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
      }),
    ),
  },
  {
    ref: 'ChannelGroup',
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
  },
)

export type ChannelGroup = Static<typeof ChannelGroupSchema>

export const WrappedChannelGroupResponseSchema = Type.Object(
  { channel_group: ChannelGroupSchema },
  {
    ref: 'WrappedChannelGroupResponse',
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
  },
)

export type WrappedChannelGroupResponse = Static<typeof WrappedChannelGroupResponseSchema>

export const PaginatedWarehouseSyncResponseSchema = Type.Object(
  {
    entries: Type.Array(WarehouseSyncSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedWarehouseSyncResponse',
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
  },
)

export type PaginatedWarehouseSyncResponse = Static<typeof PaginatedWarehouseSyncResponseSchema>

export const WrappedGoalResourceAttachmentResponseSchema = Type.Object(
  { attachment: GoalResourceAttachmentSchema },
  {
    ref: 'WrappedGoalResourceAttachmentResponse',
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
  },
)

export type WrappedGoalResourceAttachmentResponse = Static<
  typeof WrappedGoalResourceAttachmentResponseSchema
>

export const WrappedEmailLayoutResponseSchema = Type.Object(
  { email_layout: EmailLayoutSchema },
  {
    ref: 'WrappedEmailLayoutResponse',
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
  },
)

export type WrappedEmailLayoutResponse = Static<typeof WrappedEmailLayoutResponseSchema>

export const UpdateEnvironmentRequestSchema = Type.Object(
  {
    hide_pii_data: Type.Optional(
      Type.Boolean({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      }),
    ),
    label_color: Type.Optional(
      Type.String({
        description: 'A 3- or 6-digit hex color code for the environment label in the dashboard.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
      }),
    ),
  },
  {
    ref: 'UpdateEnvironmentRequest',
    description:
      'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
    examples: [{ hide_pii_data: true, label_color: '#6678D6', name: 'QA' }],
  },
)

export type UpdateEnvironmentRequest = Static<typeof UpdateEnvironmentRequestSchema>

export const SourceEventSchema = Type.Object(
  {
    event: Type.String({ description: 'The decoded event name.' }),
    last_received_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when this event was last received.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'SourceEvent',
    description: 'A known unique event received by a source.',
    examples: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }],
  },
)

export type SourceEvent = Static<typeof SourceEventSchema>

export const SourceEventsResponseSchema = Type.Object(
  {
    entries: Type.Array(SourceEventSchema, {
      description: 'The known unique events for the requested source and environment.',
    }),
  },
  {
    ref: 'SourceEventsResponse',
    description: 'A list of known unique source events.',
    examples: [{ entries: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] }],
  },
)

export type SourceEventsResponse = Static<typeof SourceEventsResponseSchema>

export const WrappedPartialRequestRequestSchema = Type.Object(
  { partial: PartialRequestSchema },
  {
    ref: 'WrappedPartialRequestRequest',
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
  },
)

export type WrappedPartialRequestRequest = Static<typeof WrappedPartialRequestRequestSchema>

export const WrappedGoalResponseSchema = Type.Object(
  { goal: GoalSchema },
  {
    ref: 'WrappedGoalResponse',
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
  },
)

export type WrappedGoalResponse = Static<typeof WrappedGoalResponseSchema>

export const HeadlessAccountSchema = Type.Object(
  {
    expires_at: Type.String({
      format: 'date-time',
      description:
        'When the account and its token are deleted unless a person claims the account first.',
    }),
    status: Type.Literal('provisioning', {
      description: 'The account is still being set up. Poll the status endpoint.',
    }),
    token: Type.String({
      description:
        'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
    }),
  },
  {
    ref: 'HeadlessAccount',
    description:
      'A headless account an agent created, with the service token the agent uses to work in it.',
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'provisioning',
        token: 'knock_st_1234567890',
      },
    ],
  },
)

export type HeadlessAccount = Static<typeof HeadlessAccountSchema>

export const ArchiveWorkflowResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
    workflow: WorkflowSchema,
  },
  {
    ref: 'ArchiveWorkflowResponse',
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
  },
)

export type ArchiveWorkflowResponse = Static<typeof ArchiveWorkflowResponseSchema>

export const ObjectRecipientReferenceSchema = Type.Object(
  {
    collection: Type.String({ description: 'The collection of the object.' }),
    id: Type.String({ description: 'The ID of the object.' }),
  },
  {
    ref: 'ObjectRecipientReference',
    description: 'An object reference.',
    examples: [{ collection: 'projects', id: 'project_1' }],
  },
)

export type ObjectRecipientReference = Static<typeof ObjectRecipientReferenceSchema>

export const EnvironmentDefaultsSchema = Type.Object(
  {
    created_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The timestamp of when the defaults were first set. Null when no defaults have been set.',
      }),
      Type.Null(),
    ]),
    preference_set: EnvironmentDefaultsPreferenceSetSchema,
    updated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'EnvironmentDefaults',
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
  },
)

export type EnvironmentDefaults = Static<typeof EnvironmentDefaultsSchema>

export const PreviewTemplateRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientReferenceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'The actor to reference in the preview.',
      }),
    ),
    channel_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('sms'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('in_app_feed'),
      ],
      { description: 'The channel type of the template to preview.' },
    ),
    data: Type.Optional(
      Type.Any({ description: 'The data to pass to the template for rendering.' }),
    ),
    layout: Type.Optional(
      Type.Union([
        Type.Object(
          {
            html_content: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
                }),
                Type.Null(),
              ]),
            ),
            key: Type.Optional(
              Type.Union([
                Type.String({ description: 'The key of an existing email layout to use.' }),
                Type.Null(),
              ]),
            ),
            text_content: Type.Optional(
              Type.Union([
                Type.String({ description: 'Inline text content for the layout.' }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
          },
        ),
        Type.Null(),
      ]),
    ),
    recipient: RecipientReferenceSchema,
    template: Type.Union(
      [
        EmailTemplateSchema,
        SmsTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        InAppFeedTemplateSchema,
      ],
      { description: 'The template content to preview. Structure depends on channel_type.' },
    ),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The tenant to associate with the preview. Must not contain whitespace.',
        }),
        Type.Null(),
      ]),
    ),
    workflow: Type.Optional(
      Type.Union([
        Type.Object(
          {
            categories: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), { description: 'Workflow categories.' }),
                Type.Null(),
              ]),
            ),
            commercial: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether the workflow is marked as commercial messaging.',
                }),
                Type.Null(),
              ]),
            ),
            key: Type.String({ description: 'The workflow key.' }),
            override_preferences: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PreviewTemplateRequest',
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
  },
)

export type PreviewTemplateRequest = Static<typeof PreviewTemplateRequestSchema>

export const UserRecipientReferenceSchema = Type.String({
  ref: 'UserRecipientReference',
  description: 'A user ID.',
  examples: ['user_1'],
})

export type UserRecipientReference = Static<typeof UserRecipientReferenceSchema>

export const ArchiveGuideResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveGuideResponse',
    description: 'The response from archiving a guide.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveGuideResponse = Static<typeof ArchiveGuideResponseSchema>

export const BroadcastRunRequestSchema = Type.Object(
  {
    recipient: Type.Object(
      { id: Type.String({ description: 'The ID of the user.' }) },
      { additionalProperties: false, description: 'The user to run the broadcast for.' },
    ),
    settings: Type.Optional(
      Type.Object(
        {
          sandbox_mode: Type.Optional(
            Type.Boolean({
              description:
                "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
            }),
          ),
          skip_delay: Type.Optional(
            Type.Boolean({ description: 'Whether to skip delay steps during the run.' }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Settings that control how the broadcast run executes.',
        },
      ),
    ),
    step_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        }),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The tenant to associate the broadcast run with. Must not contain whitespace.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BroadcastRunRequest',
    additionalProperties: false,
    description: 'A request to run a broadcast for a recipient.',
    examples: [
      {
        recipient: { id: 'user_1' },
        settings: { sandbox_mode: true, skip_delay: true },
        tenant: 'tenant_1',
      },
    ],
  },
)

export type BroadcastRunRequest = Static<typeof BroadcastRunRequestSchema>

export const GoalRequestSchema = Type.Object(
  {
    condition: GoalConditionSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional description for the goal. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description:
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
  },
  {
    ref: 'GoalRequest',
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
  },
)

export type GoalRequest = Static<typeof GoalRequestSchema>

export const WrappedGoalRequestRequestSchema = Type.Object(
  { goal: GoalRequestSchema },
  {
    ref: 'WrappedGoalRequestRequest',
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
  },
)

export type WrappedGoalRequestRequest = Static<typeof WrappedGoalRequestRequestSchema>

export const ArchiveGoalResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveGoalResponse',
    description: 'The response from archiving a goal.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveGoalResponse = Static<typeof ArchiveGoalResponseSchema>

export const PartialSchema = Type.Object(
  {
    content: Type.String({ description: 'The partial content.' }),
    description: Type.Optional(
      Type.String({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'The slug of the environment in which the partial exists.' }),
    ),
    icon_name: Type.Optional(
      Type.String({ description: 'The name of the icon to be used in the visual editor.' }),
    ),
    input_schema: Type.Optional(
      Type.Array(
        Type.Union([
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
        { description: 'The field types available for the partial.' },
      ),
    ),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the partial was created.',
    }),
    key: Type.String({
      description:
        'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the partial. Must be at maximum 255 characters in length.',
    }),
    type: Type.Union(
      [Type.Literal('html'), Type.Literal('text'), Type.Literal('json'), Type.Literal('markdown')],
      { description: "The partial type. One of 'html', 'json', 'markdown', 'text'." },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the partial was last updated.',
    }),
    valid: Type.Boolean({
      description: 'Whether the partial and its content are in a valid state.',
    }),
    visual_block_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      }),
    ),
  },
  {
    ref: 'Partial',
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
  },
)

export type Partial = Static<typeof PartialSchema>

export const WrappedPartialResponseSchema = Type.Object(
  { partial: PartialSchema },
  {
    ref: 'WrappedPartialResponse',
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
  },
)

export type WrappedPartialResponse = Static<typeof WrappedPartialResponseSchema>

export const WrappedTagRequestRequestSchema = Type.Object(
  { tag: TagRequestSchema },
  {
    ref: 'WrappedTagRequestRequest',
    description: 'Wraps the TagRequest request under the tag key.',
    examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
  },
)

export type WrappedTagRequestRequest = Static<typeof WrappedTagRequestRequestSchema>

export const PreviewEmailLayoutResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The layout field that caused the error, if available.',
                  }),
                  Type.Null(),
                ]),
              ),
              line: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description: 'The line number where the error occurred, if available.',
                  }),
                  Type.Null(),
                ]),
              ),
              message: Type.String({ description: 'A human-readable description of the error.' }),
            },
            { description: 'A rendering error with optional location information.' },
          ),
          {
            description:
              'A list of errors encountered during rendering. Present when result is "error".',
          },
        ),
        Type.Null(),
      ]),
    ),
    layout: Type.Optional(
      Type.Union([
        Type.Object(
          {
            html_body: Type.Optional(
              Type.Union([
                Type.String({ description: 'The fully rendered HTML body of the email layout.' }),
                Type.Null(),
              ]),
            ),
            text_body: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The fully rendered plain text body of the email layout.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The rendered email layout, ready to be previewed.' },
        ),
        Type.Null(),
      ]),
    ),
    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'The result of the preview.',
    }),
  },
  {
    ref: 'PreviewEmailLayoutResponse',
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
  },
)

export type PreviewEmailLayoutResponse = Static<typeof PreviewEmailLayoutResponseSchema>

export const ArchivePartialResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchivePartialResponse',
    description: 'The response from archiving a partial.',
    examples: [{ result: 'success' }],
  },
)

export type ArchivePartialResponse = Static<typeof ArchivePartialResponseSchema>

export const AssetUploadSchema = Type.Object(
  {
    content_length: Type.Integer({
      description: 'The byte length the PUT must send as Content-Length.',
    }),
    expires_in: Type.Integer({ description: 'Seconds until the upload URL expires.' }),
    filename: Type.Optional(
      Type.Union([
        Type.String({ description: 'The filename from the request, when one was sent.' }),
        Type.Null(),
      ]),
    ),
    key: Type.String({ description: 'The storage key to send when creating the asset.' }),
    mime_type: Type.String({ description: 'The MIME type the PUT must send as Content-Type.' }),
    upload_url: Type.String({
      description:
        'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
    }),
  },
  {
    ref: 'AssetUpload',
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
  },
)

export type AssetUpload = Static<typeof AssetUploadSchema>

export const UpsertEnvironmentDefaultsRequestSchema = Type.Object(
  { preference_set: EnvironmentDefaultsPreferenceSetSchema },
  {
    ref: 'UpsertEnvironmentDefaultsRequest',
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
  },
)

export type UpsertEnvironmentDefaultsRequest = Static<typeof UpsertEnvironmentDefaultsRequestSchema>

export const AuditLogLocationSchema = Type.Union([
  Type.Object(
    {
      city: Type.Optional(Type.Union([Type.String({ description: 'The city.' }), Type.Null()])),
      country_code: Type.Optional(
        Type.Union([Type.String({ description: 'The country code.' }), Type.Null()]),
      ),
      region_code: Type.Optional(
        Type.Union([Type.String({ description: 'The region code.' }), Type.Null()]),
      ),
    },
    {
      ref: 'AuditLogLocation',
      description: 'The location derived from the request IP address.',
      examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
    },
  ),
  Type.Null(),
])

export type AuditLogLocation = Static<typeof AuditLogLocationSchema>

export const WrappedWorkflowResponseSchema = Type.Object(
  { workflow: WorkflowSchema },
  {
    ref: 'WrappedWorkflowResponse',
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
  },
)

export type WrappedWorkflowResponse = Static<typeof WrappedWorkflowResponseSchema>

export const PaginatedMessageTypeResponseSchema = Type.Object(
  {
    entries: Type.Array(MessageTypeSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedMessageTypeResponse',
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
  },
)

export type PaginatedMessageTypeResponse = Static<typeof PaginatedMessageTypeResponseSchema>

export const HeadlessAccountChallengeSchema = Type.Object(
  {
    algorithm: Type.Literal('sha256', { description: 'The hash function to use.' }),
    challenge: Type.String({
      description: 'The challenge to hash. It can be used for one account.',
    }),
    difficulty: Type.Integer({
      minimum: 0,
      description: 'How many leading zero bits the hash must have.',
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the challenge stops being accepted.',
    }),
  },
  {
    ref: 'HeadlessAccountChallenge',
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
  },
)

export type HeadlessAccountChallenge = Static<typeof HeadlessAccountChallengeSchema>

export const ExchangeForApiKeyResponseSchema = Type.Object(
  {
    api_key: Type.String({
      description: 'The API key exchanged from the service token, of the requested `type`.',
    }),
  },
  {
    ref: 'ExchangeForApiKeyResponse',
    description: 'Returns an API key that can be used to make requests to the public API.',
    examples: [{ api_key: 'sk_1234567890' }],
  },
)

export type ExchangeForApiKeyResponse = Static<typeof ExchangeForApiKeyResponseSchema>

export const GuideScheduledActivationParamsSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
        examples: ['2024-03-20T10:00:00Z'],
      }),
    ),
    until: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
        examples: ['2024-03-21T10:00:00Z'],
      }),
    ),
  },
  {
    ref: 'GuideScheduledActivationParams',
    description:
      'A request to schedule the activation of a guide. At least one of from or until must be provided.',
    examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
  },
)

export type GuideScheduledActivationParams = Static<typeof GuideScheduledActivationParamsSchema>

export const PreviewWorkflowTemplateRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientReferenceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'The actor to reference in the the workflow run.',
      }),
    ),
    data: Type.Optional(
      Type.Any({ description: 'The data to pass to the workflow template for rendering.' }),
    ),
    recipient: RecipientReferenceSchema,
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The tenant to associate the workflow with. Must not contain whitespace.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PreviewWorkflowTemplateRequest',
    description: 'A request to preview a workflow template.',
    examples: [{ actor: 'dnedry', data: { park_id: 1 }, recipient: 'dnedry', tenant: 'acme-corp' }],
  },
)

export type PreviewWorkflowTemplateRequest = Static<typeof PreviewWorkflowTemplateRequestSchema>

export const TagsResponseSchema = Type.Object(
  { entries: Type.Array(TagSchema, { description: 'Tags, ordered by name.' }) },
  {
    ref: 'TagsResponse',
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
  },
)

export type TagsResponse = Static<typeof TagsResponseSchema>

export const TranslationRequestSchema = Type.Object(
  {
    content: Type.String({
      description:
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
    }),
    format: Type.Union([Type.Literal('json'), Type.Literal('po')], {
      description:
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      examples: ['json'],
    }),
  },
  {
    ref: 'TranslationRequest',
    description:
      'A translation object with a content attribute used to update or create a translation.',
    examples: [{ content: '{"hello":"Hello, world!"}', format: 'json' }],
  },
)

export type TranslationRequest = Static<typeof TranslationRequestSchema>

export const WrappedTranslationRequestRequestSchema = Type.Object(
  { translation: TranslationRequestSchema },
  {
    ref: 'WrappedTranslationRequestRequest',
    description: 'Wraps the TranslationRequest request under the translation key.',
    examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
  },
)

export type WrappedTranslationRequestRequest = Static<typeof WrappedTranslationRequestRequestSchema>

export const PaginatedWorkflowResponseSchema = Type.Object(
  {
    entries: Type.Array(WorkflowSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedWorkflowResponse',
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
  },
)

export type PaginatedWorkflowResponse = Static<typeof PaginatedWorkflowResponseSchema>

export const MemberSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the member joined the account.',
    }),
    id: Type.String({ format: 'uuid', description: 'The unique identifier of the member.' }),
    role: Type.Union(
      [
        Type.Literal('owner'),
        Type.Literal('admin'),
        Type.Literal('member'),
        Type.Literal('production_only_member'),
        Type.Literal('billing'),
        Type.Literal('support'),
      ],
      { description: "The member's role in the account." },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the member was last updated.',
    }),
    user: MemberUserSchema,
  },
  {
    ref: 'Member',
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
  },
)

export type Member = Static<typeof MemberSchema>

export const PaginatedMemberResponseSchema = Type.Object(
  {
    entries: Type.Array(MemberSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedMemberResponse',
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
  },
)

export type PaginatedMemberResponse = Static<typeof PaginatedMemberResponseSchema>

export const PaginatedAuditLogResponseSchema = Type.Object(
  {
    entries: Type.Array(AuditLogSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedAuditLogResponse',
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
  },
)

export type PaginatedAuditLogResponse = Static<typeof PaginatedAuditLogResponseSchema>

export const SourcesResponseSchema = Type.Object(
  {
    entries: Type.Array(
      Type.Object(
        {
          custom_image_url: Type.Optional(
            Type.Union([
              Type.String({ description: 'Custom image URL for the source.' }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([Type.String({ description: 'Source description.' }), Type.Null()]),
          ),
          environment_settings: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), SourceEnvironmentSettingsSchema, {
                description:
                  'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
              }),
              Type.Null(),
            ]),
          ),
          key: Type.String({ description: 'Source key.' }),
          name: Type.String({ description: 'Source display name.' }),
        },
        { description: 'A source summary.' },
      ),
      { description: 'Sources.' },
    ),
  },
  {
    ref: 'SourcesResponse',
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
  },
)

export type SourcesResponse = Static<typeof SourcesResponseSchema>

export const AuditLogResourceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The stored id of the resource. External user and object ids are not UUIDs.',
    }),
    identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
          examples: ['welcome'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union(
      [
        Type.Literal('account'),
        Type.Literal('account_user'),
        Type.Literal('api_key'),
        Type.Literal('asset'),
        Type.Literal('audience'),
        Type.Literal('broadcast'),
        Type.Literal('channel'),
        Type.Literal('channel_group'),
        Type.Literal('email_layout'),
        Type.Literal('environment'),
        Type.Literal('environment_defaults'),
        Type.Literal('event_action_mapping'),
        Type.Literal('external_audience'),
        Type.Literal('goal'),
        Type.Literal('guide'),
        Type.Literal('guide_group'),
        Type.Literal('invite'),
        Type.Literal('member'),
        Type.Literal('message_type'),
        Type.Literal('object'),
        Type.Literal('partial'),
        Type.Literal('permission_group'),
        Type.Literal('preference_category'),
        Type.Literal('preference_center'),
        Type.Literal('preference_center_domain'),
        Type.Literal('reusable_request'),
        Type.Literal('service_token'),
        Type.Literal('signing_key'),
        Type.Literal('source'),
        Type.Literal('subscription'),
        Type.Literal('tag'),
        Type.Literal('translation'),
        Type.Literal('user'),
        Type.Literal('variable'),
        Type.Literal('view'),
        Type.Literal('webhook'),
        Type.Literal('workflow'),
        Type.Literal('unknown'),
      ],
      { description: 'The type of the resource.', examples: ['workflow'] },
    ),
  },
  {
    ref: 'AuditLogResource',
    description:
      'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
    examples: [
      { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
    ],
  },
)

export type AuditLogResource = Static<typeof AuditLogResourceSchema>

export const PaginatedWarehouseResponseSchema = Type.Object(
  {
    entries: Type.Array(WarehouseSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedWarehouseResponse',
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
  },
)

export type PaginatedWarehouseResponse = Static<typeof PaginatedWarehouseResponseSchema>

export const HeadlessAccountStatusSchema = Type.Object(
  {
    expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When an unclaimed account is deleted, or null once it has been claimed.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('provisioning'),
        Type.Literal('unclaimed'),
        Type.Literal('claimed'),
        Type.Literal('expired'),
      ],
      {
        description:
          'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
      },
    ),
    usage_limits: Type.Object(
      {
        message_limit: Type.Union([
          Type.Integer({ description: 'How many messages the account can send.' }),
          Type.Null(),
        ]),
        workflow_run_limit: Type.Union([
          Type.Integer({
            description: 'How many workflow runs, one per recipient, the account can trigger.',
          }),
          Type.Null(),
        ]),
      },
      {
        description:
          'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
      },
    ),
  },
  {
    ref: 'HeadlessAccountStatus',
    description: 'Where a headless account stands, from the point of view of the agent.',
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'unclaimed',
        usage_limits: { message_limit: 100, workflow_run_limit: 100 },
      },
    ],
  },
)

export type HeadlessAccountStatus = Static<typeof HeadlessAccountStatusSchema>

export const WrappedReusableRequestRequestRequestSchema = Type.Object(
  { reusable_request: ReusableRequestRequestSchema },
  {
    ref: 'WrappedReusableRequestRequestRequest',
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
  },
)

export type WrappedReusableRequestRequestRequest = Static<
  typeof WrappedReusableRequestRequestRequestSchema
>

export const RequestTemplateHeadersStringSchema = Type.String({
  ref: 'RequestTemplateHeadersString',
  description: 'A template string that should resolve to a JSON object representing the headers.',
  examples: ['{{ data.request_headers }}'],
})

export type RequestTemplateHeadersString = Static<typeof RequestTemplateHeadersStringSchema>

export const PreviewWorkflowTemplateResponseSchema = Type.Object(
  {
    content_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('in_app_feed'),
        Type.Literal('push'),
        Type.Literal('chat'),
        Type.Literal('sms'),
        Type.Literal('http'),
      ],
      { description: 'The content type of the preview.' },
    ),
    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'The result of the preview.',
    }),
    template: Type.Union(
      [
        EmailTemplateSchema,
        InAppFeedTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        SmsTemplateSchema,
        RequestTemplateSchema,
      ],
      { description: 'The rendered template, ready to be previewed.' },
    ),
  },
  {
    ref: 'PreviewWorkflowTemplateResponse',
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
  },
)

export type PreviewWorkflowTemplateResponse = Static<typeof PreviewWorkflowTemplateResponseSchema>

export const WrappedPreferenceCategoryResponseSchema = Type.Object(
  { preference_category: PreferenceCategorySchema },
  {
    ref: 'WrappedPreferenceCategoryResponse',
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
  },
)

export type WrappedPreferenceCategoryResponse = Static<
  typeof WrappedPreferenceCategoryResponseSchema
>

export const WrappedWarehouseSyncRequestRequestSchema = Type.Object(
  { warehouse_sync: WarehouseSyncRequestSchema },
  {
    ref: 'WrappedWarehouseSyncRequestRequest',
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
  },
)

export type WrappedWarehouseSyncRequestRequest = Static<
  typeof WrappedWarehouseSyncRequestRequestSchema
>

export const PaginatedChannelGroupResponseSchema = Type.Object(
  {
    entries: Type.Array(ChannelGroupSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedChannelGroupResponse',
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
  },
)

export type PaginatedChannelGroupResponse = Static<typeof PaginatedChannelGroupResponseSchema>

export const WhoamiResponseSchema = Type.Object(
  {
    account_features: Type.Object(
      {
        batch_items_render_limit_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether batch rendering limits can be configured.' }),
        ),
        custom_branding_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether custom branding can be applied to notifications.' }),
        ),
        data_retention_days: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'Number of days data is retained, null for unlimited retention.',
            }),
            Type.Null(),
          ]),
        ),
        data_warehouse_extension_allowed: Type.Optional(
          Type.Boolean({
            description: 'Whether data warehouse integration extensions are available.',
          }),
        ),
        datadog_extension_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether Datadog integration extension is available.' }),
        ),
        dsync_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether directory sync functionality is available.' }),
        ),
        guides_monthly_notified_recipients_limit: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'Monthly limit for guide notification recipients, null for unlimited.',
            }),
            Type.Null(),
          ]),
        ),
        guides_per_tenant_scope_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether per-tenant scope for guide messages is allowed.' }),
        ),
        heap_extension_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether Heap integration extension is available.' }),
        ),
        knock_branding_required: Type.Optional(
          Type.Boolean({ description: 'Whether Knock branding is required to be displayed.' }),
        ),
        litmus_email_preview_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether Litmus email preview integration is available.' }),
        ),
        message_sent_limit: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Monthly limit for messages sent, null for unlimited.' }),
            Type.Null(),
          ]),
        ),
        new_relic_extension_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether New Relic integration extension is available.' }),
        ),
        permission_groups_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether custom permission groups can be created.' }),
        ),
        segment_extension_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether Segment integration extension is available.' }),
        ),
        self_serve_allowed: Type.Optional(
          Type.Boolean({
            description: 'Whether self-service account management features are available.',
          }),
        ),
        sso_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether single sign-on (SSO) is enabled for the account.' }),
        ),
        tenant_preferences_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether tenant-level preferences are supported.' }),
        ),
        translations_allowed: Type.Optional(
          Type.Boolean({ description: 'Whether multi-language translations are supported.' }),
        ),
      },
      { description: 'Account plan features and limits.' },
    ),
    account_name: Type.String({ description: 'The display name of the account.' }),
    account_slug: Type.String({ description: 'The unique slug identifier for the account.' }),
    service_token_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the service token if authenticated via service token, null for OAuth contexts.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([Type.Literal('service_token'), Type.Literal('oauth_context')], {
      description:
        'The type of authentication context - either a service token or OAuth user context.',
    }),
    user_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        Type.Null(),
      ]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        Type.Null(),
      ]),
    ),
    user_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WhoamiResponse',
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
  },
)

export type WhoamiResponse = Static<typeof WhoamiResponseSchema>

export const WebhookRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the webhook should be active.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the webhook.' }),
        Type.Null(),
      ]),
    ),
    event_types: Type.Array(Type.String(), {
      description:
        'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
    }),
    url: Type.String({ description: 'The URL that the webhook will send events to.' }),
  },
  {
    ref: 'WebhookRequest',
    description: 'The request body for creating or updating an outbound webhook.',
    examples: [
      {
        active: true,
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        url: 'https://example.com/webhooks',
      },
    ],
  },
)

export type WebhookRequest = Static<typeof WebhookRequestSchema>

export const WrappedWebhookRequestRequestSchema = Type.Object(
  { webhook: WebhookRequestSchema },
  {
    ref: 'WrappedWebhookRequestRequest',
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
  },
)

export type WrappedWebhookRequestRequest = Static<typeof WrappedWebhookRequestRequestSchema>

export const WrappedMessageTypeResponseSchema = Type.Object(
  { message_type: MessageTypeSchema },
  {
    ref: 'WrappedMessageTypeResponse',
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
  },
)

export type WrappedMessageTypeResponse = Static<typeof WrappedMessageTypeResponseSchema>

export const PreferenceCategoriesResponseSchema = Type.Object(
  {
    entries: Type.Array(PreferenceCategorySchema, {
      description: 'Preference categories, ordered by name.',
    }),
  },
  {
    ref: 'PreferenceCategoriesResponse',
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
  },
)

export type PreferenceCategoriesResponse = Static<typeof PreferenceCategoriesResponseSchema>

export const PaginatedItemSchemaResponseSchema = Type.Object(
  {
    entries: Type.Array(ItemSchemaSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedItemSchemaResponse',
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
  },
)

export type PaginatedItemSchemaResponse = Static<typeof PaginatedItemSchemaResponseSchema>

export const WrappedMessageTypeRequestRequestSchema = Type.Object(
  { message_type: MessageTypeRequestSchema },
  {
    ref: 'WrappedMessageTypeRequestRequest',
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
  },
)

export type WrappedMessageTypeRequestRequest = Static<typeof WrappedMessageTypeRequestRequestSchema>

export const GuideSchema = Type.Object(
  {
    activation_url_patterns: Type.Optional(
      Type.Array(GuideActivationUrlPatternSchema, {
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the guide is active.', default: false }),
    ),
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the guide was archived.',
        }),
        Type.Null(),
      ]),
    ),
    channel_key: Type.Optional(
      Type.String({ description: 'The key of the channel in which the guide exists.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the guide was created.',
    }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the guide was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        }),
        Type.Null(),
      ]),
    ),
    environment: Type.String({
      description: 'The slug of the environment in which the guide exists.',
    }),
    guide_audience_conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      }),
    ),
    key: Type.String({
      description:
        'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: Type.String({
      description: 'A name for the guide. Must be at maximum 255 characters in length.',
    }),
    semver: Type.Optional(Type.String({ description: 'The semver of the guide.' })),
    sha: Type.String({ description: 'The SHA hash of the guide.' }),
    steps: Type.Optional(
      Type.Array(GuideStepSchema, { description: 'A list of guide step objects in the guide.' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    target_audience_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the target audience for the guide. When not set, will default to targeting all users.',
        }),
        Type.Null(),
      ]),
    ),
    target_property_conditions: Type.Optional(
      Type.Union([ConditionGroupSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the guide. This is derived from the message type of the guide steps.',
      }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the guide was last updated.',
    }),
    valid: Type.Optional(Type.Boolean({ description: 'Whether the guide is valid.' })),
  },
  {
    ref: 'Guide',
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
  },
)

export type Guide = Static<typeof GuideSchema>

export const PaginatedGuideResponseSchema = Type.Object(
  {
    entries: Type.Array(GuideSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedGuideResponse',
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
  },
)

export type PaginatedGuideResponse = Static<typeof PaginatedGuideResponseSchema>

export const ArchiveAudienceResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveAudienceResponse',
    description: 'The response from archiving an audience.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveAudienceResponse = Static<typeof ArchiveAudienceResponseSchema>

export const HeadlessAccountClaimSchema = Type.Object(
  {
    claim_url: Type.String({
      description:
        'The dashboard link the person opens and signs in with the email given when the claim started.',
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the link and code stop working.',
    }),
    user_code: Type.String({
      description:
        'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
    }),
  },
  {
    ref: 'HeadlessAccountClaim',
    description: 'A claim an agent started for a person, with the link and code to show them.',
    examples: [
      {
        claim_url: 'https://dashboard.knock.app/claim-account?token=eyJhbGciOi',
        expires_at: '2026-10-28T12:10:00.000Z',
        user_code: '042917',
      },
    ],
  },
)

export type HeadlessAccountClaim = Static<typeof HeadlessAccountClaimSchema>

export const WrappedGuideResponseSchema = Type.Object(
  { guide: GuideSchema },
  {
    ref: 'WrappedGuideResponse',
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
  },
)

export type WrappedGuideResponse = Static<typeof WrappedGuideResponseSchema>

export const EmailTemplateSettingsSchema = Type.Object(
  {
    attachment_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
          examples: ['attachments'],
        }),
        Type.Null(),
      ]),
    ),
    layout_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
          examples: ['default'],
        }),
        Type.Null(),
      ]),
    ),
    pre_content: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EmailTemplateSettings',
    description:
      'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
    examples: [{ layout_key: 'default' }],
  },
)

export type EmailTemplateSettings = Static<typeof EmailTemplateSettingsSchema>

export const EnvironmentSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the environment was created.',
    }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the environment was deleted.',
        }),
        Type.Null(),
      ]),
    ),
    hide_pii_data: Type.Optional(
      Type.Boolean({
        description:
          'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        default: false,
      }),
    ),
    label_color: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The color of the environment label to display in the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
    last_commit_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp of the most-recent commit in the environment.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description: 'A human-readable name for the environment. Cannot exceed 255 characters.',
    }),
    order: Type.Integer({
      description:
        'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
    }),
    owner: Type.Union([Type.Literal('system'), Type.Literal('user')], {
      description:
        "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
      examples: ['user'],
    }),
    slug: Type.String({
      description: 'A unique slug for the environment. Cannot exceed 255 characters.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of when the environment was last updated.',
    }),
    visibility: Type.Union([Type.Literal('visible'), Type.Literal('hidden')], {
      description: 'Whether the environment is part of the account catalog.',
      examples: ['visible'],
    }),
  },
  {
    ref: 'Environment',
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
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const CommitAllResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the commit operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'CommitAllResponse',
    description: 'The response from committing all changes.',
    examples: [{ result: 'success' }],
  },
)

export type CommitAllResponse = Static<typeof CommitAllResponseSchema>

export const WrappedCommitResponseSchema = Type.Object(
  { commit: CommitSchema, promote_group: PromoteGroupSchema },
  {
    ref: 'WrappedCommitResponse',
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
  },
)

export type WrappedCommitResponse = Static<typeof WrappedCommitResponseSchema>

export const PaginatedReusableRequestResponseSchema = Type.Object(
  {
    entries: Type.Array(ReusableRequestSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedReusableRequestResponse',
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
  },
)

export type PaginatedReusableRequestResponse = Static<typeof PaginatedReusableRequestResponseSchema>

export const PaginatedCommitResponseSchema = Type.Object(
  {
    entries: Type.Array(CommitSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedCommitResponse',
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
  },
)

export type PaginatedCommitResponse = Static<typeof PaginatedCommitResponseSchema>

export const WrappedTagResponseSchema = Type.Object(
  { tag: TagSchema },
  {
    ref: 'WrappedTagResponse',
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
  },
)

export type WrappedTagResponse = Static<typeof WrappedTagResponseSchema>

export const HeadlessAccountCreateRequestSchema = Type.Object(
  {
    proof_of_work: Type.Optional(
      Type.Object(
        {
          challenge: Type.String({ description: 'The challenge, as issued.' }),
          nonce: Type.String({
            maxLength: 64,
            description: 'The nonce that solves the challenge, at most 64 bytes.',
          }),
        },
        { description: 'A challenge from the challenge endpoint and the nonce that solves it.' },
      ),
    ),
  },
  {
    ref: 'HeadlessAccountCreateRequest',
    description: 'The solved proof-of-work challenge, when one is required.',
    examples: [
      {
        proof_of_work: {
          challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
          nonce: '1048213',
        },
      },
    ],
  },
)

export type HeadlessAccountCreateRequest = Static<typeof HeadlessAccountCreateRequestSchema>

export const PaginatedPartialResponseSchema = Type.Object(
  {
    entries: Type.Array(PartialSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedPartialResponse',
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
  },
)

export type PaginatedPartialResponse = Static<typeof PaginatedPartialResponseSchema>

export const WrappedGoalAttachmentRequestRequestSchema = Type.Object(
  { attachment: GoalAttachmentRequestSchema },
  {
    ref: 'WrappedGoalAttachmentRequestRequest',
    description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
    examples: [{ attachment: { attribution_window_days: 7 } }],
  },
)

export type WrappedGoalAttachmentRequestRequest = Static<
  typeof WrappedGoalAttachmentRequestRequestSchema
>

export const PaginatedChannelResponseSchema = Type.Object(
  {
    entries: Type.Array(ChannelSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedChannelResponse',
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
  },
)

export type PaginatedChannelResponse = Static<typeof PaginatedChannelResponseSchema>

export const PaginatedEnvironmentResponseSchema = Type.Object(
  {
    entries: Type.Array(EnvironmentSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'PaginatedEnvironmentResponse',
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
  },
)

export type PaginatedEnvironmentResponse = Static<typeof PaginatedEnvironmentResponseSchema>

export const ArchiveBroadcastResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'The result of the archive operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'ArchiveBroadcastResponse',
    description: 'The response from archiving a broadcast.',
    examples: [{ result: 'success' }],
  },
)

export type ArchiveBroadcastResponse = Static<typeof ArchiveBroadcastResponseSchema>

export const PromoteAllResponseSchema = Type.Object(
  {
    promote_group: Type.Union([PromoteGroupSchema, Type.Null()]),
    result: Type.String({
      description: 'The result of the promote operation.',
      examples: ['success'],
    }),
  },
  {
    ref: 'PromoteAllResponse',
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
  },
)

export type PromoteAllResponse = Static<typeof PromoteAllResponseSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
