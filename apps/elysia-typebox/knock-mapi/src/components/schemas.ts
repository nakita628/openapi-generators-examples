import { t } from 'elysia'

export const InAppFeedChannelSettingsSchema = t.Object(
  {
    link_tracking: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to track link clicks on in-app feed notifications.',
      }),
    ),
  },
  {
    example: { link_tracking: true },
    title: 'InAppFeedChannelSettings',
    description:
      'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
  },
)

export const TranslationSchema = t.Object(
  {
    content: t.String({
      description:
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
    }),
    format: t.UnionEnum(['json', 'po'], {
      description:
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      default: undefined,
    }),
    inserted_at: t.Date({ description: 'The timestamp of when the translation was created.' }),
    locale_code: t.String({ description: 'The locale code for the translation object.' }),
    namespace: t.String({
      description:
        'An optional namespace for the translation to help categorize your translations.',
    }),
    tenant: t.Optional(
      t.String({
        description: 'An optional tenant identifier to scope the translation to a specific tenant.',
      }),
    ),
    updated_at: t.Date({ description: 'The timestamp of when the translation was last updated.' }),
  },
  {
    example: {
      content: '{"hello":"Hello, world!"}',
      format: 'json',
      inserted_at: '2021-01-01T00:00:00Z',
      locale_code: 'en',
      namespace: 'my_app',
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'Translation',
    description: 'A translation object.',
  },
)

export const FeedbackSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the feedback was received.' }),
    id: t.String({ format: 'uuid', description: 'The unique identifier of the feedback.' }),
  },
  {
    example: { created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' },
    title: 'Feedback',
    description: 'Feedback received by Knock.',
  },
)

export const SourceProvidersResponseSchema = t.Object(
  {
    entries: t.Array(
      t.Object(
        {
          key: t.String({ description: 'Provider key.' }),
          provider: t.Object(
            {
              description: t.String({ description: 'Provider display description.' }),
              name: t.String({ description: 'Provider display name.' }),
            },
            { description: 'Provider display metadata.' },
          ),
          version: t.String({ description: 'Provider version.' }),
        },
        { description: 'A source provider summary.' },
      ),
      { description: 'Source providers.' },
    ),
  },
  {
    example: {
      entries: [
        {
          key: 'segment',
          provider: { description: 'Receive customer events from Segment.', name: 'Segment' },
          version: '1.0.0',
        },
      ],
    },
    title: 'SourceProvidersResponse',
    description: 'Source providers available for creating sources.',
  },
)

export const SmsChannelSettingsSchema = t.Object(
  {
    link_tracking: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to track link clicks on SMS notifications.',
      }),
    ),
  },
  {
    example: { link_tracking: true },
    title: 'SmsChannelSettings',
    description:
      'SMS channel settings. Only used as configuration as part of a workflow channel step.',
  },
)

export const AssetSchema = t.Object(
  {
    asset_type: t.String({ description: 'The type of asset.' }),
    created_at: t.Date({ description: 'The timestamp of when this asset was created.' }),
    filename: t.Optional(
      t.Union([t.String({ description: 'The human-readable filename for this asset.' }), t.Null()]),
    ),
    id: t.String({ format: 'uuid', description: 'The unique ID for this asset.' }),
    mime_type: t.String({ description: 'The MIME type for this asset.' }),
    updated_at: t.Date({ description: 'The timestamp of when this asset was last updated.' }),
    url: t.String({ description: 'The public URL for this asset.' }),
  },
  {
    example: {
      asset_type: 'library_asset',
      created_at: '2021-01-01T00:00:00Z',
      filename: 'logo.png',
      id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
      mime_type: 'image/png',
      updated_at: '2021-01-01T00:00:00Z',
      url: 'https://assets.example.com/acc_123/proj_123/asset.png',
    },
    title: 'Asset',
    description: 'An uploaded asset file for an account.',
  },
)

export const PageInfoSchema = t.Object(
  {
    after: t.Optional(
      t.Union([
        t.String({
          description:
            'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(
      t.Union([
        t.String({
          description:
            'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
        }),
        t.Null(),
      ]),
    ),
    page_size: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of entries to fetch per-page.',
    }),
  },
  {
    example: { after: null, before: null, page_size: 25 },
    title: 'PageInfo',
    description: 'The information about a paginated result.',
  },
)

export const PaginatedAssetResponseSchema = t.Object(
  {
    entries: t.Array(AssetSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedAssetResponse',
    description: 'A paginated list of Asset. Contains a list of entries and page information.',
  },
)

export const ConditionSchema = t.Object(
  {
    argument: t.Optional(
      t.Union([
        t.String({
          example: 'some_property',
          description:
            'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
        }),
        t.Null(),
      ]),
    ),
    operator: t.UnionEnum(
      [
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
      ],
      {
        example: 'equal_to',
        description: 'The operator to use in the evaluation of the condition.',
        default: undefined,
      },
    ),
    variable: t.String({
      example: 'recipient.property',
      description:
        'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
    }),
  },
  {
    example: { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
    title: 'Condition',
    description: 'A condition to be evaluated.',
  },
)

export const ConditionGroupAllMatchSchema = t.Object(
  { all: t.Optional(t.Array(ConditionSchema, { description: 'A list of conditions.' })) },
  {
    example: {
      all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
    },
    title: 'ConditionGroupAllMatch',
    description: 'A group of conditions that must all be met.',
  },
)

export const ConditionGroupAnyMatchSchema = t.Object(
  {
    any: t.Optional(
      t.Array(t.Union([ConditionSchema, ConditionGroupAllMatchSchema]), {
        description: 'An array of conditions or nested condition groups to evaluate.',
      }),
    ),
  },
  {
    example: {
      any: [
        {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
      ],
    },
    title: 'ConditionGroupAnyMatch',
    description: 'A group of conditions that any must be met. Can contain nested alls.',
  },
)

export const ConditionGroupSchema = t.Union(
  [ConditionGroupAllMatchSchema, ConditionGroupAnyMatchSchema],
  {
    example: {
      all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
    },
    title: 'ConditionGroup',
    description: 'A group of conditions to be evaluated.',
  },
)

export const ReusableRequestSettingsSchema = t.Object(
  {
    body: t.Optional(
      t.Union([
        t.String({
          example: '{"key": "value"}',
          description: 'The body of the request. Only used for POST or PUT requests.',
        }),
        t.Null(),
      ]),
    ),
    data_input_schema: t.Optional(
      t.Union([
        t.Object({}, { description: 'A JSON schema for inputs the request accepts.' }),
        t.Null(),
      ]),
    ),
    data_input_values_str: t.Optional(
      t.Union([
        t.String({ description: 'A JSON string of input values for the request.' }),
        t.Null(),
      ]),
    ),
    headers: t.Optional(
      t.Union(
        [
          t.String({
            example: '{{ data.request_headers }}',
            title: 'RequestTemplateHeadersString',
            description:
              'A template string that should resolve to a JSON object representing the headers.',
          }),
          t.Array(
            t.Object({
              key: t.String({ example: 'X-API-Key', description: 'The key of the header.' }),
              value: t.String({ example: '1234567890', description: 'The value of the header.' }),
            }),
            {
              example: [{ key: 'X-API-Key', value: '1234567890' }],
              title: 'RequestTemplateHeadersArray',
              description:
                'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            },
          ),
        ],
        {
          example: [{ key: 'X-API-Key', value: '1234567890' }],
          title: 'RequestTemplateHeaders',
          description:
            'The headers of the request. Can be a template string or a list of key-value pairs.',
        },
      ),
    ),
    method: t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
      example: 'post',
      description: 'The HTTP method of the request.',
      default: undefined,
    }),
    query_params: t.Optional(
      t.Union(
        [
          t.String({
            example: '{{ data.request_query_params }}',
            title: 'RequestTemplateQueryParamsString',
            description:
              'A template string that should resolve to a JSON object representing the query params.',
          }),
          t.Array(
            t.Object({
              key: t.String({ example: 'key', description: 'The key of the query param.' }),
              value: t.String({ example: 'value', description: 'The value of the query param.' }),
            }),
            {
              example: [{ key: 'key', value: 'value' }],
              title: 'RequestTemplateQueryParamsArray',
              description:
                'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            },
          ),
        ],
        {
          example: [{ key: 'key', value: 'value' }],
          title: 'RequestTemplateQueryParams',
          description:
            'The query params of the request. Can be a template string or a list of key-value pairs.',
        },
      ),
    ),
    response_path: t.Optional(
      t.Union([
        t.String({
          description: 'A JSON path into the response that is merged into the workflow data.',
        }),
        t.Null(),
      ]),
    ),
    signing_key: t.Optional(
      t.Union([t.String({ description: 'The signing key used to sign the request.' }), t.Null()]),
    ),
    url: t.Optional(
      t.String({ example: 'https://example.com', description: 'The URL of the request.' }),
    ),
  },
  {
    example: {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      response_path: null,
      signing_key: null,
      url: 'https://example.com',
    },
    title: 'ReusableRequestSettings',
    description: 'The HTTP request a reusable request runs.',
  },
)

export const ReusableRequestSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([
        t.Union([ConditionGroupSchema, t.Unknown()], {
          description: 'Conditions that must be met before the request runs.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'The timestamp of when the reusable request was created.' }),
    description: t.Optional(
      t.Union([
        t.String({ description: 'An internal note about the reusable request.' }),
        t.Null(),
      ]),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the reusable request exists.',
    }),
    key: t.String({
      description:
        'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
    }),
    name: t.Optional(
      t.Union([t.String({ description: 'A name for the reusable request.' }), t.Null()]),
    ),
    settings: ReusableRequestSettingsSchema,
    sha: t.Optional(
      t.Union([t.String({ description: 'The SHA hash of the reusable request.' }), t.Null()]),
    ),
    type: t.Literal('http_fetch', {
      example: 'http_fetch',
      description: 'The reusable request type. Only http_fetch is supported.',
    }),
    updated_at: t.Date({
      description: 'The timestamp of when the reusable request was last updated.',
    }),
  },
  {
    example: {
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
    title: 'ReusableRequest',
    description: 'A reusable HTTP request that workflows can link to.',
  },
)

export const WrappedReusableRequestResponseSchema = t.Object(
  { reusable_request: ReusableRequestSchema },
  {
    example: {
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
    title: 'WrappedReusableRequestResponse',
    description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
  },
)

export const PushTemplateSchema = t.Object(
  {
    settings: t.Object(
      {
        delivery_type: t.UnionEnum(['silent', 'content'], {
          example: 'content',
          description:
            'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
          default: undefined,
        }),
        payload_overrides: t.Optional(
          t.String({
            example: '{"name": "John"}',
            description: 'A JSON object that overrides the payload sent to the push provider.',
          }),
        ),
      },
      {
        description:
          'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
      },
    ),
    text_body: t.String({
      example: 'Hello, world!',
      description: 'The body of the push notification.',
    }),
    title: t.String({
      example: 'Hello, world!',
      description: 'The title of the push notification.',
    }),
  },
  {
    example: {
      settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
      text_body: 'Hello, world!',
      title: 'Hello, world!',
    },
    title: 'PushTemplate',
    description: 'A push notification template.',
  },
)

export const TranslationCommitResourceMetadataSchema = t.Object(
  {
    locale_code: t.String({ example: 'en', description: 'The locale code of the translation.' }),
    namespace: t.Union([
      t.String({
        example: 'courses',
        description: 'The namespace of the translation, or null if it has none.',
      }),
      t.Null(),
    ]),
    tenant: t.Union([
      t.String({
        example: 'acme',
        description: "The tenant the translation is scoped to, or null if it isn't tenant-scoped.",
      }),
      t.Null(),
    ]),
  },
  {
    example: { locale_code: 'en', namespace: 'courses', tenant: null },
    title: 'TranslationCommitResourceMetadata',
    description: 'Details about the translation a commit changed.',
  },
)

export const CommitResourceSchema = t.Object(
  {
    identifier: t.String({ description: 'The unique identifier for the resource.' }),
    metadata: t.Optional(t.Union([TranslationCommitResourceMetadataSchema, t.Null()])),
    type: t.UnionEnum(
      [
        'audience',
        'email_layout',
        'guide',
        'message_type',
        'partial',
        'reusable_request',
        'translation',
        'workflow',
      ],
      { example: 'workflow', description: 'The type of the resource object.', default: undefined },
    ),
  },
  {
    example: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
    title: 'CommitResource',
    description: 'The resource object associated with the commit.',
  },
)

export const MessageTypeBooleanFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Boolean({ example: true, description: 'The default value of the boolean field.' }),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the boolean field.' },
      ),
    ),
    type: t.Literal('boolean', { example: 'boolean', description: 'The type of the field.' }),
  },
  {
    example: {
      key: 'boolean_field',
      label: 'Boolean Field',
      settings: {
        default: false,
        description: 'A description of the boolean field',
        required: true,
      },
      type: 'boolean',
    },
    title: 'MessageTypeBooleanField',
    description: 'A boolean field used in a message type.',
  },
)

export const MessageTypeTextFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.String({
                example: 'A placeholder',
                description: 'The default value of the text field.',
              }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          max_length: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
          min_length: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the text field.' },
      ),
    ),
    type: t.Literal('text', { example: 'text', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeTextField',
    description: 'A text field used in a message type.',
  },
)

export const MessageTypeButtonFieldSchema = t.Object(
  {
    action: MessageTypeTextFieldSchema,
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the button field.' },
      ),
    ),
    text: MessageTypeTextFieldSchema,
    type: t.Literal('button', { example: 'button', description: 'The type of the field.' }),
  },
  {
    example: {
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
        settings: { description: 'A description of the text field in the button', required: true },
        type: 'text',
      },
      type: 'button',
    },
    title: 'MessageTypeButtonField',
    description: 'A button field used in a message type.',
  },
)

export const MessageTypeColorFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.String({ example: '#FF0000', description: 'The default hex color value.' }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the color field.' },
      ),
    ),
    type: t.Literal('color', { example: 'color', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeColorField',
    description:
      'A hex color field (#RGB or #RRGGBB) used in a message type or partial input schema.',
  },
)

export const MessageTypeUrlFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.String({
                example: 'https://example.com',
                description: 'The default value of the URL field.',
              }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the url field.' },
      ),
    ),
    type: t.Literal('url', { example: 'url', description: 'The type of the field.' }),
  },
  {
    example: {
      key: 'url_field',
      label: 'URL Field',
      settings: {
        description: 'A description of the URL field',
        placeholder: 'A placeholder for the URL field',
        required: true,
      },
      type: 'url',
    },
    title: 'MessageTypeUrlField',
    description: 'A URL field used in a message type.',
  },
)

export const MessageTypeImageFieldSchema = t.Object(
  {
    action: MessageTypeTextFieldSchema,
    alt: MessageTypeTextFieldSchema,
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the image field.' },
      ),
    ),
    type: t.Literal('image', { example: 'image', description: 'The type of the field.' }),
    url: MessageTypeUrlFieldSchema,
  },
  {
    example: {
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
    title: 'MessageTypeImageField',
    description: 'An image field used in a message type.',
  },
)

export const MessageTypeJsonFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.Object(
                {},
                { example: { key: 'value' }, description: 'The default value of the JSON field.' },
              ),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
          schema: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: { properties: { key: { type: 'string' } } },
                  description:
                    'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Settings for the json field.' },
      ),
    ),
    type: t.Literal('json', { example: 'json', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeJsonField',
    description: 'A JSON field used in a message type.',
  },
)

export const MessageTypeListFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.Array(t.Unknown(), {
                example: [{ answer: 'A notification platform', question: 'What is Knock?' }],
                description: 'The default value of the list field.',
              }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          item_schema: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: {
                    properties: { answer: { type: 'string' }, question: { type: 'string' } },
                    type: 'object',
                  },
                  description:
                    'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
                },
              ),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the list field.' },
      ),
    ),
    type: t.Literal('list', { example: 'list', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeListField',
    description: 'A list field used in a message type.',
  },
)

export const MessageTypeMarkdownFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.String({
              example: '# Heading\n\nThis is **bold** and this is *italic*.',
              description: 'The default value of the markdown field.',
            }),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the markdown field.' },
      ),
    ),
    type: t.Literal('markdown', { example: 'markdown', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeMarkdownField',
    description: 'A markdown field used in a message type.',
  },
)

export const MessageTypeMultiSelectFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Object(
      {
        default: t.Optional(
          t.Union([
            t.Array(t.String(), {
              example: ['option1', 'option3'],
              description: 'The default values for the multi-select field.',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(
          t.Union([
            t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
            t.Null(),
          ]),
        ),
        options: t.Optional(
          t.Array(
            t.Object({
              label: t.Optional(
                t.String({ example: 'Option 1', description: 'The display label for the option.' }),
              ),
              value: t.String({ example: 'option1', description: 'The value for the option.' }),
            }),
            { description: 'The available options for the multi-select field.' },
          ),
        ),
        placeholder: t.Optional(
          t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
        ),
        required: t.Optional(
          t.Boolean({ example: true, description: 'Whether the field is required.' }),
        ),
      },
      { description: 'Settings for the multi_select field.' },
    ),
    type: t.Literal('multi_select', {
      example: 'multi_select',
      description: 'The type of the field.',
    }),
  },
  {
    example: {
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
    title: 'MessageTypeMultiSelectField',
    description: 'A multi-select field used in a message type.',
  },
)

export const MessageTypeNumberFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.Number({ example: 42, description: 'The default numeric value.' }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          max: t.Optional(
            t.Union([
              t.Number({ description: 'Optional inclusive maximum allowed value.' }),
              t.Null(),
            ]),
          ),
          min: t.Optional(
            t.Union([
              t.Number({ description: 'Optional inclusive minimum allowed value.' }),
              t.Null(),
            ]),
          ),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
          unit_label: t.Optional(
            t.Union([
              t.String({
                description: 'Optional short label shown after the input (e.g. px, kg).',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Settings for the number field.' },
      ),
    ),
    type: t.Literal('number', { example: 'number', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeNumberField',
    description:
      'A numeric field used in a message type or partial input schema, with optional min/max bounds and a unit label for display.',
  },
)

export const MessageTypeSelectFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Object(
      {
        default: t.Optional(
          t.Union([
            t.String({
              example: 'option1',
              description: 'The default value for the select field.',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(
          t.Union([
            t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
            t.Null(),
          ]),
        ),
        options: t.Optional(
          t.Array(
            t.Object({
              label: t.Optional(
                t.String({ example: 'Option 1', description: 'The display label for the option.' }),
              ),
              value: t.String({ example: 'option1', description: 'The value for the option.' }),
            }),
            { description: 'The available options for the select field.' },
          ),
        ),
        placeholder: t.Optional(
          t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
        ),
        required: t.Optional(
          t.Boolean({ example: true, description: 'Whether the field is required.' }),
        ),
      },
      { description: 'Settings for the select field.' },
    ),
    type: t.Literal('select', { example: 'select', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeSelectField',
    description: 'A select field used in a message type.',
  },
)

export const MessageTypeTextareaFieldSchema = t.Object(
  {
    key: t.String({ example: 'key', description: 'The unique key of the field.' }),
    label: t.Union([
      t.String({ example: 'Label', description: 'The label of the field.' }),
      t.Null(),
    ]),
    settings: t.Optional(
      t.Object(
        {
          default: t.Optional(
            t.Union([
              t.String({
                example: 'A placeholder',
                description: 'The default value of the textarea field.',
              }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ example: 'A description of the field, used in the UI as a hint text.' }),
              t.Null(),
            ]),
          ),
          max_length: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000 })),
          min_length: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
          placeholder: t.Optional(
            t.Union([t.String({ example: 'A placeholder for the field.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether the field is required.' }),
          ),
        },
        { description: 'Settings for the textarea field.' },
      ),
    ),
    type: t.Literal('textarea', { example: 'textarea', description: 'The type of the field.' }),
  },
  {
    example: {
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
    title: 'MessageTypeTextareaField',
    description: 'A textarea field used in a message type.',
  },
)

export const PartialRequestSchema = t.Object(
  {
    content: t.String({ description: 'The partial content.' }),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    icon_name: t.Optional(
      t.String({ description: 'The name of the icon to be used in the visual editor.' }),
    ),
    input_schema: t.Optional(
      t.Array(
        t.Union([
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
    name: t.String({
      description: 'A name for the partial. Must be at maximum 255 characters in length.',
    }),
    type: t.UnionEnum(['html', 'text', 'json', 'markdown'], {
      description: "The partial type. One of 'html', 'json', 'markdown', 'text'.",
      default: undefined,
    }),
    visual_block_enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      }),
    ),
  },
  {
    example: {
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
    title: 'PartialRequest',
    description: 'A partial object with attributes to update or create a partial.',
  },
)

export const RecipientReferenceSchema = t.Union(
  [
    t.String({ example: 'user_1', title: 'UserRecipientReference', description: 'A user ID.' }),
    t.Object(
      {
        collection: t.String({ description: 'The collection of the object.' }),
        id: t.String({ description: 'The ID of the object.' }),
      },
      {
        example: { collection: 'projects', id: 'project_1' },
        title: 'ObjectRecipientReference',
        description: 'An object reference.',
      },
    ),
  ],
  {
    example: { collection: 'projects', id: 'project_1' },
    title: 'RecipientReference',
    description:
      'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
  },
)

export const BrandingOverridesSchema = t.Union([
  t.Object(
    {
      dark_icon_url: t.Optional(
        t.Union([t.String({ description: 'A URL for a dark mode icon override.' }), t.Null()]),
      ),
      dark_logo_url: t.Optional(
        t.Union([t.String({ description: 'A URL for a dark mode logo override.' }), t.Null()]),
      ),
      dark_primary_color: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The dark mode primary brand color in hex format.',
          }),
          t.Null(),
        ]),
      ),
      dark_primary_color_contrast: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The dark mode contrast color for the primary brand color in hex format.',
          }),
          t.Null(),
        ]),
      ),
      icon_url: t.Optional(
        t.Union([t.String({ description: 'A URL for a light mode icon override.' }), t.Null()]),
      ),
      logo_url: t.Optional(
        t.Union([t.String({ description: 'A URL for a light mode logo override.' }), t.Null()]),
      ),
      primary_color: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode primary brand color in hex format.',
          }),
          t.Null(),
        ]),
      ),
      primary_color_contrast: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode contrast color for the primary brand color in hex format.',
          }),
          t.Null(),
        ]),
      ),
      primary_text_color: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode primary text color in hex format.',
          }),
          t.Null(),
        ]),
      ),
      secondary_text_color: t.Optional(
        t.Union([
          t.String({
            pattern: '^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$',
            description: 'The light mode secondary text color in hex format.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      example: {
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
      title: 'BrandingOverrides',
      description:
        'Overrides to apply against account branding variables in an email layout, including dark mode-specific values.',
    },
  ),
  t.Null(),
])

export const EmailLayoutRequestSchema = t.Object(
  {
    branding_overrides: t.Optional(BrandingOverridesSchema),
    footer_links: t.Optional(
      t.Array(
        t.Object({
          text: t.String({ description: 'The text to display as the link.' }),
          url: t.String({ description: 'The URL to link to.' }),
        }),
        { description: 'A list of one or more items to show in the footer of the email layout.' },
      ),
    ),
    html_layout: t.String({
      description: 'The complete HTML or MJML content of the email layout.',
    }),
    is_mjml: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The friendly name of this email layout.' }),
    text_layout: t.String({ description: 'The complete plain text content of the email layout.' }),
  },
  {
    example: {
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
    title: 'EmailLayoutRequest',
    description: 'A request to update or create an email layout.',
  },
)

export const PreviewEmailLayoutRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, t.Unknown()], {
        description: 'The actor to reference in the preview.',
      }),
    ),
    data: t.Optional(
      t.Object({}, { description: 'The data to pass to the layout for rendering.' }),
    ),
    email_layout: EmailLayoutRequestSchema,
    recipient: RecipientReferenceSchema,
    tenant: t.Optional(
      t.Union([
        t.String({
          description: 'The tenant to associate with the preview. Must not contain whitespace.',
        }),
        t.Null(),
      ]),
    ),
    workflow: t.Optional(
      t.Union([
        t.Object(
          {
            categories: t.Optional(
              t.Union([t.Array(t.String(), { description: 'Workflow categories.' }), t.Null()]),
            ),
            key: t.String({ description: 'The workflow key.' }),
          },
          {
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      data: { order_id: 123 },
      email_layout: {
        html_layout: '<html><body>Hello {{ recipient.name }}! {{ content }}</body></html>',
        name: 'Transactional',
        text_layout: 'Hello {{ recipient.name }}! {{ content }}',
      },
      recipient: 'user_123',
    },
    title: 'PreviewEmailLayoutRequest',
    description:
      'A request to preview an email layout, without requiring a layout to be persisted within Knock.',
  },
)

export const AssetUploadRequestSchema = t.Object(
  {
    content_length: t.Integer({
      minimum: 1,
      maximum: 5000000,
      description:
        'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
    }),
    filename: t.Optional(
      t.Union([
        t.String({
          description:
            'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
        }),
        t.Null(),
      ]),
    ),
    mime_type: t.String({
      example: 'image/png',
      description: 'The MIME type of the file. One of image/jpeg, image/png, or image/gif.',
    }),
  },
  {
    example: { content_length: 20480, filename: 'logo.png', mime_type: 'image/png' },
    title: 'AssetUploadRequest',
    description: 'A request for a time-limited URL the client uses to upload an asset file.',
  },
)

export const ChannelProviderSettingSchema = t.Object(
  {
    default: t.Unknown(),
    enum: t.Union([
      t.Array(t.String(), {
        description: 'The values the setting accepts, or null when it accepts any value.',
      }),
      t.Null(),
    ]),
    name: t.String({ description: "The setting's key in a channel's provider settings." }),
    required: t.Boolean({ description: 'Whether the provider always requires the setting.' }),
    secret: t.Boolean({
      description:
        'Whether the setting is a secret. Secret values are write-only and never returned.',
    }),
    type: t.UnionEnum(['string', 'boolean', 'integer', 'number', 'object', 'array'], {
      description: "The JSON type of the setting's value.",
      default: undefined,
    }),
  },
  {
    example: {
      default: null,
      enum: ['us', 'eu'],
      name: 'region',
      required: true,
      secret: false,
      type: 'string',
    },
    title: 'ChannelProviderSetting',
    description: "A setting a channel provider takes in a channel's environment settings.",
  },
)

export const ChannelProviderSchema = t.Object(
  {
    channel_type: t.UnionEnum(
      ['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'],
      {
        description: 'The type of channel the provider sends messages through.',
        default: undefined,
      },
    ),
    id: t.String({ description: "The provider's id, used as a channel's `provider`." }),
    name: t.String({ description: "The provider's display name." }),
    settings: t.Array(ChannelProviderSettingSchema, {
      description: "The settings the provider takes in a channel's environment settings.",
    }),
  },
  {
    example: {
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
    title: 'ChannelProvider',
    description: 'A channel provider, with the settings it takes.',
  },
)

export const ChannelProvidersResponseSchema = t.Object(
  { entries: t.Array(ChannelProviderSchema, { description: 'Channel providers.' }) },
  {
    example: {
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
    title: 'ChannelProvidersResponse',
    description: 'Channel providers available for creating channels.',
  },
)

export const AuditLogSchema = t.Object(
  {
    action: t.String({
      example: 'workflow.updated',
      description: 'The action that was performed, such as `workflow.updated` or `seat.removed`.',
    }),
    actor: t.Union([
      t.Object(
        {
          email: t.String({ description: 'The email address of the user.' }),
          id: t.String({ format: 'uuid', description: 'The unique identifier for the user.' }),
          name: t.Optional(t.Union([t.String({ description: 'The name of the user.' }), t.Null()])),
        },
        {
          example: {
            email: 'ada@example.com',
            id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
            name: 'Ada Lovelace',
          },
          title: 'AuditLogActor',
          description: 'The Knock user who performed the action.',
        },
      ),
      t.Null(),
    ]),
    agent_session_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The agent session that performed the action, when the source is an agent.',
      }),
      t.Null(),
    ]),
    environment: t.Union([
      t.String({
        example: 'development',
        description:
          'The slug of the environment or branch where the action happened. Null for account-level actions.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid', description: 'The unique identifier for the audit log entry.' }),
    inserted_at: t.Date({ description: 'The timestamp of when the action happened.' }),
    ip_address: t.Union([
      t.String({ description: 'The IP address of the request that performed the action.' }),
      t.Null(),
    ]),
    location: t.Union([
      t.Object(
        {
          city: t.Optional(t.Union([t.String({ description: 'The city.' }), t.Null()])),
          country_code: t.Optional(
            t.Union([t.String({ description: 'The country code.' }), t.Null()]),
          ),
          region_code: t.Optional(
            t.Union([t.String({ description: 'The region code.' }), t.Null()]),
          ),
        },
        {
          example: { city: 'New York', country_code: 'US', region_code: 'NY' },
          title: 'AuditLogLocation',
          description: 'The location derived from the request IP address.',
        },
      ),
      t.Null(),
    ]),
    project_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The project the action belongs to. Null for account-level actions.',
      }),
      t.Null(),
    ]),
    request_id: t.Union([
      t.String({ description: 'The id of the request that performed the action.' }),
      t.Null(),
    ]),
    request_source: t.Union([
      t.UnionEnum(['dashboard', 'mapi', 'agent'], {
        description: 'Where the action originated.',
        default: undefined,
      }),
      t.Null(),
    ]),
    resource: t.Object(
      {
        id: t.String({
          description: 'The stored id of the resource. External user and object ids are not UUIDs.',
        }),
        identifier: t.Optional(
          t.Union([
            t.String({
              example: 'welcome',
              description:
                'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
            }),
            t.Null(),
          ]),
        ),
        type: t.UnionEnum(
          [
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
          ],
          { example: 'workflow', description: 'The type of the resource.', default: undefined },
        ),
      },
      {
        example: {
          id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
          identifier: 'welcome',
          type: 'workflow',
        },
        title: 'AuditLogResource',
        description:
          'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
      },
    ),
  },
  {
    example: {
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
    title: 'AuditLog',
    description:
      'An account audit log entry. Commit rows are returned by the commits endpoint. The entry does not include the stored change diff.',
  },
)

export const RequestTemplateHeadersSchema = t.Union(
  [
    t.String({
      example: '{{ data.request_headers }}',
      title: 'RequestTemplateHeadersString',
      description:
        'A template string that should resolve to a JSON object representing the headers.',
    }),
    t.Array(
      t.Object({
        key: t.String({ example: 'X-API-Key', description: 'The key of the header.' }),
        value: t.String({ example: '1234567890', description: 'The value of the header.' }),
      }),
      {
        example: [{ key: 'X-API-Key', value: '1234567890' }],
        title: 'RequestTemplateHeadersArray',
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
      },
    ),
  ],
  {
    example: [{ key: 'X-API-Key', value: '1234567890' }],
    title: 'RequestTemplateHeaders',
    description:
      'The headers of the request. Can be a template string or a list of key-value pairs.',
  },
)

export const SendWindowSchema = t.Object(
  {
    day: t.UnionEnum(
      ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      { description: 'The day of the week.', default: undefined },
    ),
    from: t.Optional(
      t.Union([
        t.String({ example: '09:00', description: 'The start time of the send window.' }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['send', 'do_not_send'], {
      example: 'send',
      description: 'The type of send window.',
      default: undefined,
    }),
    until: t.Optional(
      t.Union([
        t.String({ example: '17:00', description: 'The end time of the send window.' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { day: 'monday', from: '09:00', type: 'send', until: '17:00' },
    title: 'SendWindow',
    description: 'A send window time for a notification. Describes a single day.',
  },
)

export const WebhookTemplateSchema = t.Object(
  {
    body: t.Optional(
      t.Union([
        t.String({
          example: '{"key": "value"}',
          description: 'The body of the request. Only used for POST or PUT requests.',
        }),
        t.Null(),
      ]),
    ),
    headers: t.Optional(
      t.Array(
        t.Object({
          key: t.String({ example: 'X-API-Key', description: 'The key of the header.' }),
          value: t.String({ example: '1234567890', description: 'The value of the header.' }),
        }),
        {
          description:
            'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        },
      ),
    ),
    method: t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
      example: 'post',
      description: 'The HTTP method of the webhook.',
      default: undefined,
    }),
    query_params: t.Optional(
      t.Array(
        t.Object({
          key: t.String({ example: 'key', description: 'The key of the query param.' }),
          value: t.String({ example: 'value', description: 'The value of the query param.' }),
        }),
        {
          description:
            'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        },
      ),
    ),
    url: t.String({ example: 'https://example.com', description: 'The URL of the webhook.' }),
  },
  {
    example: {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      url: 'https://example.com',
    },
    title: 'WebhookTemplate',
    description:
      'A webhook template. By default, a webhook step will use the request settings you configured in your webhook channel. You can override this as you see fit on a per-step basis.',
  },
)

export const WorkflowWebhookStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_type: t.Optional(
      t.Literal('http', {
        example: 'http',
        description: 'The type of the channel step. Always `http` for webhook steps.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: WebhookTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowWebhookStep',
    description:
      'A webhook step within a workflow to send an HTTP request to a generic channel. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const InAppFeedTemplateSchema = t.Object(
  {
    action_buttons: t.Optional(
      t.Array(
        t.Object(
          {
            action: t.String({
              example: 'https://example.com',
              description: 'The URI for this action.',
            }),
            label: t.String({
              example: 'Button 1',
              description: 'The label of the action button.',
            }),
          },
          { description: 'A single-action button to be rendered in an in-app feed cell.' },
        ),
        { description: 'The action buttons of the in-app feed message.' },
      ),
    ),
    action_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://example.com',
          description:
            'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
        }),
        t.Null(),
      ]),
    ),
    markdown_body: t.String({
      example: 'Hello, world!',
      description: 'The markdown body of the in-app feed.',
    }),
  },
  {
    example: {
      action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
      action_url: 'https://example.com',
      markdown_body: 'Hello, world!',
    },
    title: 'InAppFeedTemplate',
    description: 'An in-app feed template.',
  },
)

export const WorkflowInAppFeedStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_overrides: t.Optional(
      t.Union([InAppFeedChannelSettingsSchema, t.Unknown()], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: t.Optional(
      t.Literal('in_app_feed', {
        example: 'in_app_feed',
        description: 'The type of the channel step. Always `in_app_feed` for in-app feed steps.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: InAppFeedTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowInAppFeedStep',
    description:
      'An in-app feed step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const WorkflowInAppGuideStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_type: t.Literal('in_app_guide', {
      example: 'in_app_guide',
      description: 'The type of the channel step. Always `in_app_guide` for in-app guide steps.',
    }),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    guide_key: t.Optional(
      t.Union([
        t.String({
          example: 'onboarding',
          description:
            "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowInAppGuideStep',
    description:
      'An in-app guide step within a workflow. References a guide that will be shown to recipients who execute this step. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const ChatChannelSettingsSchema = t.Object(
  {
    email_based_user_id_resolution: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
      }),
    ),
    link_tracking: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to track link clicks on chat notifications.',
      }),
    ),
    link_tracking_uses_short_links: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
      }),
    ),
  },
  {
    example: {
      email_based_user_id_resolution: true,
      link_tracking: true,
      link_tracking_uses_short_links: true,
    },
    title: 'ChatChannelSettings',
    description:
      'Chat channel settings. Only used as configuration as part of a workflow channel step.',
  },
)

export const ChatTemplateSchema = t.Object(
  {
    json_body: t.Optional(
      t.Union([
        t.String({
          example: '{"type": "text", "text": "Hello, world!"}',
          description:
            'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
        }),
        t.Null(),
      ]),
    ),
    markdown_body: t.String({
      example: 'Hello, world!',
      description: 'The markdown body of the chat template.',
    }),
    summary: t.Optional(
      t.String({
        example: 'Hello, world!',
        description:
          'The summary of the chat template. Used by some chat apps in their push notifications.',
      }),
    ),
  },
  {
    example: { json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' },
    title: 'ChatTemplate',
    description: 'A chat template.',
  },
)

export const WorkflowChatStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_overrides: t.Optional(
      t.Union([ChatChannelSettingsSchema, t.Unknown()], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: t.Optional(
      t.Literal('chat', {
        example: 'chat',
        description: 'The type of the channel step. Always `chat` for chat steps.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: ChatTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowChatStep',
    description:
      'A chat step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const SmsTemplateSchema = t.Object(
  {
    settings: t.Optional(
      t.Union(
        [
          t.Object(
            {
              payload_overrides: t.Optional(
                t.Union([
                  t.String({
                    example: '{"name": "John"}',
                    description:
                      'A JSON object that overrides the payload sent to the SMS provider.',
                  }),
                  t.Null(),
                ]),
              ),
              to_number: t.Optional(
                t.Union([
                  t.String({
                    example: '+1234567890',
                    description:
                      'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
            },
          ),
          t.Unknown(),
        ],
        { description: 'The settings for the SMS template. Can be omitted.' },
      ),
    ),
    text_body: t.String({ example: 'Hello, world!', description: 'The message of the SMS.' }),
  },
  {
    example: {
      settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
      text_body: 'Hello, world!',
    },
    title: 'SmsTemplate',
    description: 'An SMS template.',
  },
)

export const WorkflowSmsStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_overrides: t.Optional(
      t.Union([SmsChannelSettingsSchema, t.Unknown()], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: t.Optional(
      t.Literal('sms', {
        example: 'sms',
        description: 'The type of the channel step. Always `sms` for SMS steps.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: SmsTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowSmsStep',
    description:
      'A SMS step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const PushChannelSettingsSchema = t.Object(
  {
    token_deregistration: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
      }),
    ),
  },
  {
    example: { token_deregistration: true },
    title: 'PushChannelSettings',
    description:
      'Push channel settings. Only used as configuration as part of a workflow channel step.',
  },
)

export const WorkflowPushStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_overrides: t.Optional(
      t.Union([PushChannelSettingsSchema, t.Unknown()], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: t.Optional(
      t.Literal('push', {
        example: 'push',
        description: 'The type of the channel step. Always `push` for push steps.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: PushTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowPushStep',
    description:
      'A push step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const EmailChannelSettingsSchema = t.Object(
  {
    bcc_address: t.Optional(
      t.Union([
        t.String({
          example: 'hello@example.com',
          description: 'The BCC address on email notifications. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    cc_address: t.Optional(
      t.Union([
        t.String({
          example: 'hello@example.com',
          description: 'The CC address on email notifications. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    from_address: t.Optional(
      t.Union([
        t.String({
          example: 'hello@example.com',
          description: 'The email address from which this channel will send. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    from_name: t.Optional(
      t.Union([
        t.String({
          example: 'John Doe',
          description: 'The name from which this channel will send. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    json_overrides: t.Optional(
      t.Union([
        t.String({
          example: '{"some_override": true}',
          description:
            'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    link_tracking: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to track link clicks on email notifications.',
      }),
    ),
    open_tracking: t.Optional(
      t.Boolean({ example: true, description: 'Whether to track opens on email notifications.' }),
    ),
    reply_to_address: t.Optional(
      t.Union([
        t.String({
          example: 'hello@example.com',
          description: 'The Reply-to address on email notifications. Supports liquid.',
        }),
        t.Null(),
      ]),
    ),
    to_address: t.Optional(
      t.String({
        example: 'hello@example.com',
        description:
          'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
      }),
    ),
  },
  {
    example: {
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
    title: 'EmailChannelSettings',
    description:
      'Email channel settings. Only used as configuration as part of a workflow channel step.',
  },
)

export const EmailButtonSetBlockButtonSchema = t.Object(
  {
    action: t.String({ description: 'The action of the button.' }),
    label: t.String({ description: 'The label of the button.' }),
    size_attrs: t.Optional(
      t.Object(
        {
          is_fullwidth: t.Optional(t.Boolean({ description: 'Whether the button is full width.' })),
          size: t.Optional(
            t.UnionEnum(['sm', 'md', 'lg'], {
              description: 'The size of the button.',
              default: undefined,
            }),
          ),
        },
        { description: 'The size attributes of the button.' },
      ),
    ),
    style_attrs: t.Optional(
      t.Object(
        {
          background_color: t.Optional(
            t.String({ description: 'The background color of the button.' }),
          ),
          border_color: t.Optional(t.String({ description: 'The border color of the button.' })),
          border_radius: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The border radius of the button.',
            }),
          ),
          border_width: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The border width of the button.',
            }),
          ),
          text_color: t.Optional(t.String({ description: 'The text color of the button.' })),
        },
        { description: 'The style attributes of the button.' },
      ),
    ),
    variant: t.UnionEnum(['solid', 'outline'], {
      example: 'solid',
      description: 'The variant of the button.',
      default: undefined,
    }),
  },
  {
    example: {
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
    title: 'EmailButtonSetBlockButton',
    description: 'A button in a button set block.',
  },
)

export const EmailButtonSetBlockSchema = t.Object(
  {
    buttons: t.Array(EmailButtonSetBlockButtonSchema, {
      description: 'A list of buttons in the button set.',
    }),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    layout_attrs: t.Optional(
      t.Object(
        {
          column_gap: t.Integer({
            maximum: 9007199254740991,
            description: 'The column_gap layout attribute of the block.',
          }),
          horizontal_align: t.UnionEnum(['left', 'center', 'right'], {
            description: 'The horizontal alignment of the block.',
            default: undefined,
          }),
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: t.Literal('button_set', { example: 'button_set', description: 'The type of the block.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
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
    title: 'EmailButtonSetBlock',
    description: 'A button set block in an email template.',
  },
)

export const EmailDividerBlockSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    layout_attrs: t.Optional(
      t.Object(
        {
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: t.Literal('divider', { example: 'divider', description: 'The type of the block.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'divider',
    },
    title: 'EmailDividerBlock',
    description: 'A divider block in an email template.',
  },
)

export const EmailHtmlBlockSchema = t.Object(
  {
    content: t.String({
      description:
        'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    }),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    layout_attrs: t.Optional(
      t.Object(
        {
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: t.Literal('html', { example: 'html', description: 'The type of the block.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
      content: '<p>Hello, world!</p>',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'html',
    },
    title: 'EmailHtmlBlock',
    description: 'An HTML block in an email template.',
  },
)

export const EmailImageBlockSchema = t.Object(
  {
    action: t.Optional(
      t.Union([t.String({ description: 'Optional action URL for the image.' }), t.Null()]),
    ),
    alt: t.Optional(t.Union([t.String({ description: 'Alt text for the image.' }), t.Null()])),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    layout_attrs: t.Optional(
      t.Object(
        {
          horizontal_align: t.UnionEnum(['left', 'center', 'right'], {
            description: 'The horizontal alignment of the block.',
            default: undefined,
          }),
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    style_attrs: t.Optional(
      t.Object(
        {
          width: t.Optional(t.String({ example: '100%', description: 'The width of the image.' })),
        },
        { description: 'The style attributes of the image.' },
      ),
    ),
    type: t.Literal('image', { example: 'image', description: 'The type of the block.' }),
    url: t.String({ format: 'uri', description: 'The URL of the image to display.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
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
    title: 'EmailImageBlock',
    description: 'An image block in an email template.',
  },
)

export const EmailMarkdownBlockSchema = t.Object(
  {
    content: t.String({
      description:
        'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    }),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    layout_attrs: t.Optional(
      t.Object(
        {
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    type: t.Literal('markdown', { example: 'markdown', description: 'The type of the block.' }),
    variant: t.Optional(
      t.Literal('default', {
        example: 'default',
        description: 'The flavor of markdown to use for the block.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
      content: '# Hello, world!',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'markdown',
    },
    title: 'EmailMarkdownBlock',
    description: 'A markdown block in an email template.',
  },
)

export const EmailPartialBlockSchema = t.Object(
  {
    attrs: t.Object({}, { description: 'The attributes to pass to the partial block.' }),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the block.',
      }),
    ),
    key: t.String({ description: 'The key of the partial block to invoke.' }),
    layout_attrs: t.Optional(
      t.Object(
        {
          padding_bottom: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_bottom layout attribute of the block.',
          }),
          padding_left: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_left layout attribute of the block.',
          }),
          padding_right: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_right layout attribute of the block.',
          }),
          padding_top: t.Integer({
            maximum: 9007199254740991,
            description: 'The padding_top layout attribute of the block.',
          }),
        },
        { description: 'The layout attributes of the block.' },
      ),
    ),
    name: t.String({ description: 'The name of the partial block.' }),
    type: t.Literal('partial', { example: 'partial', description: 'The type of the block.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      }),
    ),
  },
  {
    example: {
      attrs: { foo: 'bar' },
      key: 'my_partial',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      name: 'my_partial',
      type: 'partial',
    },
    title: 'EmailPartialBlock',
    description:
      'A partial block in an email template, used to render a reusable partial component.',
  },
)

export const EmailVisualBlocksSchema = t.Array(
  t.Union([
    EmailButtonSetBlockSchema,
    EmailDividerBlockSchema,
    EmailHtmlBlockSchema,
    EmailImageBlockSchema,
    EmailMarkdownBlockSchema,
    EmailPartialBlockSchema,
  ]),
  {
    example: [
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
    title: 'EmailVisualBlocks',
    description: 'The visual blocks that make up the email template.',
  },
)

export const EmailTemplateSchema = t.Object(
  {
    html_body: t.Optional(
      t.Union([
        t.String({
          example: '<p>Hello, world!</p>',
          description:
            'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
        }),
        t.Null(),
      ]),
    ),
    is_mjml: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
        }),
        t.Null(),
      ]),
    ),
    settings: t.Object(
      {
        attachment_key: t.Optional(
          t.Union([
            t.String({
              example: 'attachments',
              description:
                "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
            }),
            t.Null(),
          ]),
        ),
        layout_key: t.Optional(
          t.Union([
            t.String({
              example: 'default',
              description:
                'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
            }),
            t.Null(),
          ]),
        ),
        pre_content: t.Optional(
          t.Union([
            t.String({
              description:
                'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        example: { layout_key: 'default' },
        title: 'EmailTemplateSettings',
        description:
          'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
      },
    ),
    subject: t.String({
      example: 'Hello, world!',
      description:
        'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    }),
    text_body: t.Optional(
      t.Union([
        t.String({
          example: 'Hello, world!',
          description:
            'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
        }),
        t.Null(),
      ]),
    ),
    visual_blocks: t.Optional(
      t.Union([EmailVisualBlocksSchema, t.Unknown()], {
        description:
          'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
      }),
    ),
  },
  {
    example: {
      html_body:
        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
      settings: { layout_key: 'default' },
      subject: 'Welcome to {{ vars.app_name }}',
      text_body:
        'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
    },
    title: 'EmailTemplate',
    description: 'An email message template.',
  },
)

export const WorkflowEmailStepSchema = t.Object(
  {
    channel_group_key: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description:
            'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.Optional(
      t.Union([
        t.String({
          example: 'postmark',
          description:
            "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        }),
        t.Null(),
      ]),
    ),
    channel_overrides: t.Optional(
      t.Union([EmailChannelSettingsSchema, t.Unknown()], {
        description: 'A map of channel overrides for the channel step.',
      }),
    ),
    channel_type: t.Optional(
      t.Literal('email', {
        example: 'email',
        description:
          'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this channel step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Send a message to the channel',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Channel', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'channel_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    send_windows: t.Optional(
      t.Union([
        t.Array(SendWindowSchema, {
          description:
            'A list of send window objects. Must include one send window object per day of the week.',
        }),
        t.Null(),
      ]),
    ),
    template: EmailTemplateSchema,
    type: t.Literal('channel', {
      example: 'channel',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowEmailStep',
    description:
      'An email step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  },
)

export const WorkflowAIAgentStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'AI agent step description',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'AI agent step', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'ai_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        halt_on_error: t.Optional(
          t.Union([
            t.Boolean({
              example: true,
              description: 'Whether to halt the workflow if the AI fetch fails.',
            }),
            t.Null(),
          ]),
        ),
        model: t.UnionEnum(
          [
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
          ],
          {
            example: 'anthropic:claude-haiku-4-5',
            description: 'The AI model to use in `provider:model` format.',
            default: undefined,
          },
        ),
        request_prompt: t.String({
          example: 'You are a helpful assistant.',
          description: 'The prompt template for the AI request. Supports Liquid templating.',
        }),
        response_schema: t.Optional(
          t.Union([
            t.String({
              example: '{"type": "object", "properties": {"summary": {"type": "string"}}}',
              description:
                'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
            }),
            t.Null(),
          ]),
        ),
        response_type: t.UnionEnum(['text', 'json'], {
          example: 'text',
          description: 'The type of response to expect from the AI model.',
          default: undefined,
        }),
        web_search_enabled: t.Optional(
          t.Union([
            t.Boolean({
              example: false,
              description: 'Whether to enable web search for the AI request.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The settings for the AI agent step.' },
    ),
    type: t.Literal('ai_agent', {
      example: 'ai_agent',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
      name: 'AI agent step',
      ref: 'ai_agent_step',
      settings: {
        model: 'anthropic:claude-haiku-4-5',
        request_prompt: 'You are a helpful assistant.',
        response_type: 'text',
      },
      type: 'ai_agent',
    },
    title: 'WorkflowAIAgentStep',
    description:
      "An AI agent function step. Fetches data from an AI model and merges it into the workflow's `data` scope for use in later steps. Supports Liquid templating in the prompt. Read more in the [docs](https://docs.knock.app/designing-workflows/ai-agent-function).",
  },
)

export const DurationSchema = t.Object(
  {
    unit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks', 'months'], {
      example: 'minutes',
      description: 'The unit of time.',
      default: undefined,
    }),
    value: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The value of the duration.',
    }),
  },
  {
    example: { unit: 'minutes', value: 10 },
    title: 'Duration',
    description: 'A duration of time, represented as a unit and a value.',
  },
)

export const DelayTimeWindowSchema = t.Object(
  {
    day: t.UnionEnum(
      ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      { description: 'The day of the week.', default: undefined },
    ),
    from: t.Optional(
      t.Union([
        t.String({
          example: '09:00',
          description: 'The time the window opens. When blank, the window is open all day.',
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['open', 'closed'], {
      example: 'open',
      description:
        'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
      default: undefined,
    }),
    until: t.Optional(
      t.Union([
        t.String({
          example: '17:00',
          description:
            'The time the window closes. When blank, the window is open until the end of the day.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { day: 'monday', from: '09:00', type: 'open', until: '17:00' },
    title: 'DelayTimeWindow',
    description:
      'A time window for a delay step. Describes a single day and when the delay can resume on it.',
  },
)

export const WorkflowDelayStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this delay step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Delay for 10 seconds',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Delay', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'delay_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        delay_for: t.Optional(
          t.Union([DurationSchema, t.Unknown()], {
            description:
              'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
          }),
        ),
        delay_until_field_path: t.Optional(
          t.String({
            example: 'recipient.delay_until',
            description:
              'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
          }),
        ),
        delay_until_time_windows: t.Optional(
          t.Union([
            t.Array(DelayTimeWindowSchema, {
              description:
                'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
            }),
            t.Null(),
          ]),
        ),
        workflow_version_mode: t.Optional(
          t.Union([
            t.UnionEnum(['pinned', 'latest'], {
              example: 'latest',
              description:
                'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
      },
    ),
    type: t.Literal('delay', { example: 'delay', description: 'The type of the workflow step.' }),
  },
  {
    example: {
      conditions: {},
      description: 'Delay for 10 seconds',
      name: 'Delay',
      ref: 'delay_step',
      settings: { delay_for: { unit: 'seconds', value: 10 } },
      type: 'delay',
    },
    title: 'WorkflowDelayStep',
    description:
      'A delay function step. Read more in the [docs](https://docs.knock.app/designing-workflows/delay-function).',
  },
)

export const WorkflowWaitForEventIntegrationSourceEventSchema = t.Object(
  {
    event_key: t.String({
      example: 'order.updated',
      description: 'The name of the event to wait for.',
    }),
    event_type: t.Literal('integration_source', {
      example: 'integration_source',
      description: 'The type of event to wait for.',
    }),
    integration_source_key: t.String({
      example: 'segment',
      description: 'The key of the integration source that emits the event to wait for.',
    }),
    recipient_path: t.Optional(
      t.Union([
        t.String({
          example: 'body.userId',
          description:
            'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      event_key: 'order.updated',
      event_type: 'integration_source',
      integration_source_key: 'segment',
      recipient_path: 'userId',
    },
    title: 'WorkflowWaitForEventIntegrationSourceEvent',
    description: 'An integration source event to wait for.',
  },
)

export const WorkflowWaitForEventMessageEventSchema = t.Object(
  {
    event_key: t.UnionEnum(
      [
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
      ],
      {
        example: 'interacted',
        description: 'The message lifecycle event to wait for.',
        default: undefined,
      },
    ),
    event_type: t.Literal('message', {
      example: 'message',
      description: 'The type of event to wait for.',
    }),
    source_key: t.String({
      example: 'engagement-workflow',
      description: 'The key of the message source to scope the wait to.',
    }),
    source_type: t.UnionEnum(['workflow', 'broadcast', 'guide'], {
      example: 'workflow',
      description: 'The type of message source to scope the wait to.',
      default: undefined,
    }),
  },
  {
    example: {
      event_key: 'interacted',
      event_type: 'message',
      source_key: 'engagement-workflow',
      source_type: 'workflow',
    },
    title: 'WorkflowWaitForEventMessageEvent',
    description: 'A message event to wait for from a message source.',
  },
)

export const WorkflowWaitForEventWorkflowEventSchema = t.Object(
  {
    event_key: t.UnionEnum(['started', 'completed'], {
      example: 'completed',
      description: 'The workflow lifecycle event to wait for.',
      default: undefined,
    }),
    event_type: t.Literal('workflow', {
      example: 'workflow',
      description: 'The type of event to wait for.',
    }),
    source_key: t.String({
      example: 'onboarding',
      description: 'The key of the workflow whose lifecycle event should match this wait.',
    }),
  },
  {
    example: { event_key: 'completed', event_type: 'workflow', source_key: 'onboarding' },
    title: 'WorkflowWaitForEventWorkflowEvent',
    description:
      'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
  },
)

export const WorkflowWaitForEventAudienceEventSchema = t.Object(
  {
    audience_key: t.String({
      example: 'vip-users',
      description: 'The key of the audience to wait for membership changes.',
    }),
    event_key: t.UnionEnum(['enter', 'exit'], {
      example: 'enter',
      description: 'The audience membership transition to wait for.',
      default: undefined,
    }),
    event_type: t.Literal('audience', {
      example: 'audience',
      description: 'The type of event to wait for.',
    }),
  },
  {
    example: { audience_key: 'vip-users', event_key: 'enter', event_type: 'audience' },
    title: 'WorkflowWaitForEventAudienceEvent',
    description:
      'An audience membership event to wait for when a recipient enters or exits an audience.',
  },
)

export const WorkflowWaitForEventRecipientEventSchema = t.Object(
  {
    event_key: t.Optional(
      t.Literal('updated', {
        example: 'updated',
        description: 'Recipient lifecycle event to wait for. Always "updated" today.',
      }),
    ),
    event_type: t.Literal('recipient', {
      example: 'recipient',
      description: 'The type of event to wait for.',
    }),
  },
  {
    example: { event_key: 'updated', event_type: 'recipient' },
    title: 'WorkflowWaitForEventRecipientEvent',
    description: 'A recipient updated event to wait for from the workflow recipient.',
  },
)

export const WorkflowWaitForEventStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Wait for the order to be updated.',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Wait for event', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'wait_for_event_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Union(
      [
        t.Object(
          {
            event: WorkflowWaitForEventIntegrationSourceEventSchema,
            expires_after: t.Optional(
              t.Union([DurationSchema, t.Unknown()], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: t.Optional(
              t.Array(
                t.Object({
                  conditions: t.Optional(
                    t.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: t.Optional(
                    t.Literal('and', {
                      example: 'and',
                      description: 'The operator used to join the conditions in the group.',
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'continue',
                description: 'The action to take when a matching event is received.',
                default: undefined,
              }),
            ),
            on_timeout: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'halt',
                description: 'The action to take when the wait expires before a match.',
                default: undefined,
              }),
            ),
          },
          { description: 'Settings for waiting on an integration source event.' },
        ),
        t.Object(
          {
            event: WorkflowWaitForEventMessageEventSchema,
            expires_after: t.Optional(
              t.Union([DurationSchema, t.Unknown()], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: t.Array(
              t.Object({
                conditions: t.Optional(
                  t.Array(ConditionSchema, { description: 'A list of conditions.' }),
                ),
                operator: t.Optional(
                  t.Literal('and', {
                    example: 'and',
                    description: 'The operator used to join the conditions in the group.',
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
              },
            ),
            on_match: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'continue',
                description: 'The action to take when a matching event is received.',
                default: undefined,
              }),
            ),
            on_timeout: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'halt',
                description: 'The action to take when the wait expires before a match.',
                default: undefined,
              }),
            ),
          },
          { description: 'Settings for waiting on a message event.' },
        ),
        t.Object(
          {
            event: WorkflowWaitForEventWorkflowEventSchema,
            expires_after: t.Optional(
              t.Union([DurationSchema, t.Unknown()], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: t.Array(
              t.Object({
                conditions: t.Optional(
                  t.Array(ConditionSchema, { description: 'A list of conditions.' }),
                ),
                operator: t.Optional(
                  t.Literal('and', {
                    example: 'and',
                    description: 'The operator used to join the conditions in the group.',
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
              },
            ),
            on_match: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'continue',
                description: 'The action to take when a matching event is received.',
                default: undefined,
              }),
            ),
            on_timeout: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'halt',
                description: 'The action to take when the wait expires before a match.',
                default: undefined,
              }),
            ),
          },
          { description: 'Settings for waiting on a workflow event.' },
        ),
        t.Object(
          {
            event: WorkflowWaitForEventAudienceEventSchema,
            expires_after: t.Optional(
              t.Union([DurationSchema, t.Unknown()], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: t.Optional(
              t.Array(
                t.Object({
                  conditions: t.Optional(
                    t.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: t.Optional(
                    t.Literal('and', {
                      example: 'and',
                      description: 'The operator used to join the conditions in the group.',
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'continue',
                description: 'The action to take when a matching event is received.',
                default: undefined,
              }),
            ),
            on_timeout: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'halt',
                description: 'The action to take when the wait expires before a match.',
                default: undefined,
              }),
            ),
          },
          { description: 'Settings for waiting on an audience membership event.' },
        ),
        t.Object(
          {
            event: WorkflowWaitForEventRecipientEventSchema,
            expires_after: t.Optional(
              t.Union([DurationSchema, t.Unknown()], {
                description:
                  'A duration object that describes how long to wait for a matching event before timing out.',
              }),
            ),
            match_conditions: t.Optional(
              t.Array(
                t.Object({
                  conditions: t.Optional(
                    t.Array(ConditionSchema, { description: 'A list of conditions.' }),
                  ),
                  operator: t.Optional(
                    t.Literal('and', {
                      example: 'and',
                      description: 'The operator used to join the conditions in the group.',
                    }),
                  ),
                }),
                {
                  description:
                    'A list of condition groups the incoming event must match to resolve the wait.',
                },
              ),
            ),
            on_match: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'continue',
                description: 'The action to take when a matching event is received.',
                default: undefined,
              }),
            ),
            on_timeout: t.Optional(
              t.UnionEnum(['continue', 'halt'], {
                example: 'halt',
                description: 'The action to take when the wait expires before a match.',
                default: undefined,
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
    type: t.Literal('wait_for_event', {
      example: 'wait_for_event',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowWaitForEventStep',
    description:
      'A wait for event function step that pauses a workflow until a matching event is received.',
  },
)

export const WorkflowBatchStepSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Batch step description',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Batch step', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'batch_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        batch_execution_mode: t.Optional(
          t.Union([
            t.UnionEnum(['accumulate', 'flush_leading'], {
              example: 'accumulate',
              description:
                'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        batch_items_max_limit: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 1000,
              description:
                'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
            }),
            t.Null(),
          ]),
        ),
        batch_items_render_limit: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description:
                'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
            }),
            t.Null(),
          ]),
        ),
        batch_key: t.Optional(
          t.Union([
            t.String({
              example: 'data.project_id',
              description: 'The data property to use to batch notifications per recipient.',
            }),
            t.Null(),
          ]),
        ),
        batch_order: t.Optional(
          t.Union([
            t.UnionEnum(['asc', 'desc'], {
              example: 'asc',
              description:
                'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        batch_until_field_path: t.Optional(
          t.Union([
            t.String({
              example: 'recipient.batch_until',
              description:
                'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
            }),
            t.Null(),
          ]),
        ),
        batch_window: t.Optional(
          t.Union([DurationSchema, t.Unknown()], {
            description:
              'The window of time to collect events in the batch. Must be 90 days or less.',
          }),
        ),
        batch_window_extension_limit: t.Optional(
          t.Union([DurationSchema, t.Unknown()], {
            description:
              'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
          }),
        ),
        batch_window_type: t.Optional(
          t.Union([
            t.UnionEnum(['fixed', 'sliding'], {
              example: 'fixed',
              description: 'The type of the batch window used. One of: `fixed` or `sliding`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        workflow_version_mode: t.Optional(
          t.Union([
            t.UnionEnum(['pinned', 'latest'], {
              example: 'latest',
              description:
                'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The settings for the batch step.' },
    ),
    type: t.Literal('batch', { example: 'batch', description: 'The type of the workflow step.' }),
  },
  {
    example: {
      description: 'Batch step description',
      name: 'Batch step',
      ref: 'batch_step',
      settings: { batch_key: 'data.project_id', batch_window: { unit: 'minutes', value: 10 } },
      type: 'batch',
    },
    title: 'WorkflowBatchStep',
    description:
      'A batch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/batch-function).',
  },
)

export const RequestTemplateSchema = t.Object(
  {
    body: t.Optional(
      t.Union([
        t.String({
          example: '{"key": "value"}',
          description: 'The body of the request. Only used for POST or PUT requests.',
        }),
        t.Null(),
      ]),
    ),
    headers: t.Optional(
      t.Union(
        [
          t.String({
            example: '{{ data.request_headers }}',
            title: 'RequestTemplateHeadersString',
            description:
              'A template string that should resolve to a JSON object representing the headers.',
          }),
          t.Array(
            t.Object({
              key: t.String({ example: 'X-API-Key', description: 'The key of the header.' }),
              value: t.String({ example: '1234567890', description: 'The value of the header.' }),
            }),
            {
              example: [{ key: 'X-API-Key', value: '1234567890' }],
              title: 'RequestTemplateHeadersArray',
              description:
                'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            },
          ),
        ],
        {
          example: [{ key: 'X-API-Key', value: '1234567890' }],
          title: 'RequestTemplateHeaders',
          description:
            'The headers of the request. Can be a template string or a list of key-value pairs.',
        },
      ),
    ),
    method: t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
      example: 'post',
      description: 'The HTTP method of the request.',
      default: undefined,
    }),
    query_params: t.Optional(
      t.Union(
        [
          t.String({
            example: '{{ data.request_query_params }}',
            title: 'RequestTemplateQueryParamsString',
            description:
              'A template string that should resolve to a JSON object representing the query params.',
          }),
          t.Array(
            t.Object({
              key: t.String({ example: 'key', description: 'The key of the query param.' }),
              value: t.String({ example: 'value', description: 'The value of the query param.' }),
            }),
            {
              example: [{ key: 'key', value: 'value' }],
              title: 'RequestTemplateQueryParamsArray',
              description:
                'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            },
          ),
        ],
        {
          example: [{ key: 'key', value: 'value' }],
          title: 'RequestTemplateQueryParams',
          description:
            'The query params of the request. Can be a template string or a list of key-value pairs.',
        },
      ),
    ),
    url: t.String({ example: 'https://example.com', description: 'The URL of the request.' }),
  },
  {
    example: {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      url: 'https://example.com',
    },
    title: 'RequestTemplate',
    description: 'A request template for a fetch function step.',
  },
)

export const WorkflowFetchStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Fetch step description',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Fetch step', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'fetch_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: RequestTemplateSchema,
    type: t.Literal('http_fetch', {
      example: 'http_fetch',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowFetchStep',
    description:
      "A fetch function step. Retrieves data from an external source and merges it into the workflow's `data` scope for use in later steps. Read more in the [docs](https://docs.knock.app/designing-workflows/fetch-function).",
  },
)

export const WorkflowUpdateDataStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Update data step description.',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Update data', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'update_data_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        data: t.String({
          example: '{"key": "value"}',
          description:
            "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
        }),
      },
      { description: 'The settings for the update data step.' },
    ),
    type: t.Literal('update_data', {
      example: 'update_data',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
      description: 'Update data step description.',
      name: 'Update data',
      ref: 'update_data_1',
      settings: { data: '{"key": "value"}' },
      type: 'update_data',
    },
    title: 'WorkflowUpdateDataStep',
    description:
      "An update data function step. Merges data into the workflow's `data` scope for use in subsequent steps.",
  },
)

export const WorkflowUpdateObjectStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Update object step description.',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Update object', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'update_object_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        recipient_gid: t.String({
          example: 'gid://Object/projects/123',
          description:
            'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
        }),
        update_properties: t.String({
          example: '{"status": "active", "updated_at": "{{ timestamp }}"}',
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the object.',
        }),
      },
      { description: 'The settings for the update object step.' },
    ),
    type: t.Literal('update_object', {
      example: 'update_object',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
      description: 'Update object step description.',
      name: 'Update object',
      ref: 'update_object_1',
      settings: {
        recipient_gid: 'gid://Object/projects/123',
        update_properties: '{"status": "active"}',
      },
      type: 'update_object',
    },
    title: 'WorkflowUpdateObjectStep',
    description:
      'An update object step. Updates properties of a specific object referenced in the workflow.',
  },
)

export const WorkflowUpdateTenantStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Update tenant step description.',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Update tenant', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'update_tenant_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        recipient_gid: t.Optional(
          t.Union([
            t.String({
              example: 'gid://Object/$tenants/tenant-123',
              description:
                "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
            }),
            t.Null(),
          ]),
        ),
        recipient_mode: t.UnionEnum(['current', 'reference'], {
          example: 'reference',
          description:
            "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
          default: undefined,
        }),
        update_properties: t.String({
          example: '{"name": "Updated Tenant", "status": "active"}',
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
        }),
      },
      { description: 'The settings for the update tenant step.' },
    ),
    type: t.Literal('update_tenant', {
      example: 'update_tenant',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowUpdateTenantStep',
    description:
      'An update tenant step. Updates properties of a specific tenant referenced in the workflow.',
  },
)

export const WorkflowUpdateUserStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Update user step description.',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Update user', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'update_user_1',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        recipient_gid: t.Optional(
          t.Union([
            t.String({
              example: 'gid://Object/$users/user-123',
              description:
                "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
            }),
            t.Null(),
          ]),
        ),
        recipient_mode: t.UnionEnum(['current', 'reference'], {
          example: 'reference',
          description:
            "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
          default: undefined,
        }),
        update_properties: t.String({
          example: '{"name": "Updated User", "email": "user@example.com"}',
          description:
            'A JSON string or Liquid template that evaluates to the properties to update on the user.',
        }),
      },
      { description: 'The settings for the update user step.' },
    ),
    type: t.Literal('update_user', {
      example: 'update_user',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowUpdateUserStep',
    description:
      'An update user step. Updates properties of a specific user referenced in the workflow.',
  },
)

export const WorkflowThrottleStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Throttle step description',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Throttle step', description: 'A name for the workflow step.' }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'throttle_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        throttle_key: t.Optional(
          t.Union([
            t.String({
              example: 'data.project_id',
              description: 'The data property to use to throttle notifications per recipient.',
            }),
            t.Null(),
          ]),
        ),
        throttle_limit: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description:
                'The maximum number of workflows to allow within the duration window. Defaults to 1.',
            }),
            t.Null(),
          ]),
        ),
        throttle_window: t.Optional(
          t.Union([
            t.Union([DurationSchema, t.Unknown()], {
              description: 'The duration of the throttle window.',
            }),
            t.Null(),
          ]),
        ),
        throttle_window_field_path: t.Optional(
          t.Union([
            t.String({
              example: 'recipient.throttle_window',
              description:
                'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The settings for the throttle step.' },
    ),
    type: t.Literal('throttle', {
      example: 'throttle',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
      name: 'Throttle step',
      ref: 'throttle_step',
      settings: {
        throttle_key: 'data.project_id',
        throttle_limit: 1,
        throttle_window: { unit: 'minutes', value: 10 },
      },
      type: 'throttle',
    },
    title: 'WorkflowThrottleStep',
    description:
      'A throttle function step. Read more in the [docs](https://docs.knock.app/designing-workflows/throttle-function).',
  },
)

export const WorkflowTriggerWorkflowStepSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this trigger workflow step.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Trigger workflow step description',
          description: 'A description for the workflow step.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Trigger workflow step',
          description: 'A name for the workflow step.',
        }),
        t.Null(),
      ]),
    ),
    ref: t.String({
      example: 'trigger_workflow_step',
      description: 'The reference key of the workflow step. Must be unique per workflow.',
    }),
    settings: t.Object(
      {
        actor: t.Optional(
          t.String({
            example: '{{ actor.id }}',
            description: 'The actor to trigger the workflow with. Supports liquid.',
          }),
        ),
        cancellation_key: t.Optional(
          t.String({
            example: '{{ workflow.cancellation_key }}',
            description: 'The cancellation key to trigger the workflow with. Supports liquid.',
          }),
        ),
        data: t.Optional(
          t.String({
            example: '{{ data | json }}',
            description: 'The data to be supplied to the workflow. Supports liquid.',
          }),
        ),
        recipients: t.Optional(
          t.String({
            example: '{{ recipient.id }}',
            description:
              'The recipients or recipient to trigger the workflow for. Supports liquid.',
          }),
        ),
        tenant: t.Optional(
          t.String({
            example: '{{ tenant.id }}',
            description: 'The tenant to trigger the workflow with. Supports liquid.',
          }),
        ),
        workflow_key: t.Optional(
          t.String({
            example: 'dinosaurs-loose',
            description: 'The key of the workflow to trigger. Supports liquid.',
          }),
        ),
      },
      { description: 'The settings for the workflow trigger workflow step.' },
    ),
    type: t.Literal('trigger_workflow', {
      example: 'trigger_workflow',
      description: 'The type of the workflow step.',
    }),
  },
  {
    example: {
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
    title: 'WorkflowTriggerWorkflowStep',
    description:
      'A workflow trigger function step. Read more in the [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).',
  },
)

const WorkflowBranchStepModule = t.Module({
  WorkflowBranchStep: t.Object(
    {
      branches: t.Array(
        t.Object(
          {
            conditions: t.Optional(
              t.Union([ConditionGroupSchema, t.Unknown()], {
                description: 'A set of conditions to be evaluated for this branch.',
              }),
            ),
            name: t.Optional(
              t.String({
                example: 'The name of the branch.',
                description: 'The name of the branch.',
              }),
            ),
            steps: t.Optional(
              t.Array(t.Ref('WorkflowStep'), {
                description: 'A list of steps that will be executed if the branch is chosen.',
              }),
            ),
            terminates: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
              }),
            ),
          },
          {
            example: {
              conditions: {
                all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
              },
              name: 'Pro plan',
              steps: [],
              terminates: false,
            },
            title: 'WorkflowBranchStepBranch',
            description: 'A branch in a branch step.',
          },
        ),
        { description: 'A list of workflow branches to be evaluated.' },
      ),
      description: t.Optional(
        t.String({
          example: 'Branch description',
          description:
            'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        }),
      ),
      name: t.Optional(
        t.Union([
          t.String({ example: 'Branch', description: 'A name for the workflow step.' }),
          t.Null(),
        ]),
      ),
      ref: t.String({
        example: 'branch_step',
        description: 'The reference key of the workflow step. Must be unique per workflow.',
      }),
      type: t.Literal('branch', { example: 'branch', description: 'The type of step.' }),
    },
    {
      example: {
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
      title: 'WorkflowBranchStep',
      description:
        'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
    },
  ),
  WorkflowStep: t.Union(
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
      t.Ref('WorkflowBranchStep'),
      t.Ref('WorkflowRandomCohortStep'),
      WorkflowTriggerWorkflowStepSchema,
    ],
    {
      example: {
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
      title: 'WorkflowStep',
      description:
        'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
    },
  ),
  WorkflowRandomCohortStepBranch: t.Object(
    {
      name: t.Optional(
        t.String({ example: 'Control', description: 'The name of the cohort branch.' }),
      ),
      percentage: t.String({
        example: '50',
        description:
          'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
      }),
      steps: t.Optional(
        t.Array(t.Ref('WorkflowStep'), {
          description:
            'A list of steps that will be executed for recipients assigned to this cohort.',
        }),
      ),
      terminates: t.Optional(
        t.Boolean({
          example: false,
          description:
            'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
        }),
      ),
    },
    {
      example: { name: 'Control', percentage: '50', steps: [], terminates: false },
      title: 'WorkflowRandomCohortStepBranch',
      description: 'A cohort branch in an experiment step.',
    },
  ),
  WorkflowRandomCohortStep: t.Object(
    {
      cohort_branches: t.Array(t.Ref('WorkflowRandomCohortStepBranch'), {
        description:
          'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      }),
      cohort_key: t.Optional(
        t.Union([
          t.String({
            example: 'tenant.id',
            description:
              'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([
          t.String({
            example: 'Experiment step description.',
            description:
              'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({ example: 'Experiment', description: 'A name for the workflow step.' }),
          t.Null(),
        ]),
      ),
      ref: t.String({
        example: 'experiment_1',
        description: 'The reference key of the workflow step. Must be unique per workflow.',
      }),
      type: t.Literal('random_cohort', {
        example: 'random_cohort',
        description: 'The type of step.',
      }),
    },
    {
      example: {
        cohort_branches: [
          { name: 'Control', percentage: '50', steps: [], terminates: false },
          { name: 'Variant', percentage: '50', steps: [], terminates: false },
        ],
        description: 'Experiment step description.',
        name: 'Experiment',
        ref: 'experiment_1',
        type: 'random_cohort',
      },
      title: 'WorkflowRandomCohortStep',
      description:
        'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
    },
  ),
})

export const WorkflowBranchStepSchema = WorkflowBranchStepModule.Import('WorkflowBranchStep')

export const WorkflowStepSchema = WorkflowBranchStepModule.Import('WorkflowStep')

export const WorkflowRandomCohortStepBranchSchema = WorkflowBranchStepModule.Import(
  'WorkflowRandomCohortStepBranch',
)

export const WorkflowRandomCohortStepSchema = WorkflowBranchStepModule.Import(
  'WorkflowRandomCohortStep',
)

export const MessageTypeVariantSchema = t.Object(
  {
    fields: t.Array(
      t.Union([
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
    key: t.String({
      description:
        'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the variant. Must be at maximum 255 characters in length.',
    }),
  },
  {
    example: {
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
    title: 'MessageTypeVariant',
    description: 'A variant of a message type.',
  },
)

export const MessageTypeRequestSchema = t.Object(
  {
    description: t.Union([
      t.String({
        description:
          'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
      }),
      t.Null(),
    ]),
    icon_name: t.Optional(t.String({ description: 'The icon name of the message type.' })),
    name: t.String({
      description: 'A name for the message type. Must be at maximum 255 characters in length.',
    }),
    preview: t.String({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: t.Optional(
      t.String({ example: '1.0.0', description: 'The semantic version of the message type.' }),
    ),
    variants: t.Optional(
      t.Array(MessageTypeVariantSchema, { description: 'The variants of the message type.' }),
    ),
  },
  {
    example: {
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
    title: 'MessageTypeRequest',
    description: 'A request to create a message type.',
  },
)

export const VariableRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
        }),
        t.Null(),
      ]),
    ),
    environment_values: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Null()]), {
        description:
          'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
      }),
    ),
    type: t.UnionEnum(['public', 'secret'], {
      description:
        'The type of the variable. Required, and it cannot be changed after the variable is created.',
      default: undefined,
    }),
    value: t.Optional(
      t.Union([
        t.String({
          description:
            'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      description: 'Source signing secret',
      environment_values: { development: 'my_dev_secret_value', production: '' },
      type: 'secret',
      value: 'my_secret_value',
    },
    title: 'VariableRequest',
    description: 'A request to create or update a variable.',
  },
)

export const GoalConditionSchema = t.Object(
  {
    event: t.Union(
      [WorkflowWaitForEventIntegrationSourceEventSchema, WorkflowWaitForEventAudienceEventSchema],
      { description: 'The event to track. Supports integration_source and audience event types.' },
    ),
    match_conditions: t.Optional(
      t.Array(ConditionGroupSchema, {
        description:
          'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
      }),
    ),
  },
  {
    example: {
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
    title: 'GoalCondition',
    description:
      'A goal condition consisting of a polymorphic event and optional match conditions.',
  },
)

export const GoalSchema = t.Object(
  {
    condition: GoalConditionSchema,
    created_at: t.Date({ description: 'The timestamp of when the goal was created. (read-only).' }),
    description: t.Optional(
      t.Union([
        t.String({
          description: 'An optional description for the goal. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the goal exists. (read-only).',
    }),
    key: t.String({
      description:
        'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    name: t.String({
      description:
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    sha: t.String({ description: 'The SHA hash of the goal data. (read-only).' }),
    updated_at: t.Date({
      description: 'The timestamp of when the goal was last updated. (read-only).',
    }),
  },
  {
    example: {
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
    title: 'Goal',
    description:
      'A goal defines an event condition that is tracked and attributed to messaging resources.',
  },
)

export const PaginatedGoalResponseSchema = t.Object(
  {
    entries: t.Array(GoalSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedGoalResponse',
    description: 'A paginated list of Goal. Contains a list of entries and page information.',
  },
)

export const GoalAttachmentRequestSchema = t.Object(
  {
    attribution_window_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 30,
        description:
          'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
      }),
    ),
  },
  {
    example: { attribution_window_days: 7 },
    title: 'GoalAttachmentRequest',
    description: 'Settings for the goal attachment.',
  },
)

export const SourceEventActionMappingSchema = t.Object(
  {
    action_parameters: t.Optional(
      t.Union([
        t.Object({}, { description: 'The action-specific parameters for the mapping.' }),
        t.Null(),
      ]),
    ),
    action_type: t.UnionEnum(
      [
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
      ],
      {
        description: 'The action that is performed when this mapping matches a source event.',
        default: undefined,
      },
    ),
    active: t.Boolean({
      description: 'Whether the mapping is active. Inactive mappings are skipped during execution.',
    }),
    created_at: t.Date({ description: 'The timestamp of when the mapping was created.' }),
    event_type: t.String({ description: 'The decoded event type that triggers the action.' }),
    is_deleted: t.Boolean({
      description:
        "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
    }),
    updated_at: t.Date({ description: 'The timestamp of when the mapping was last updated.' }),
  },
  {
    example: {
      action_parameters: null,
      action_type: 'workflows_trigger',
      active: true,
      created_at: '2021-01-01T00:00:00Z',
      event_type: 'Order Created',
      is_deleted: false,
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'SourceEventActionMapping',
    description: 'An action mapping attached to a source event.',
  },
)

export const SourcePreprocessScriptSchema = t.Object(
  {
    language: t.Literal('javascript', {
      description: 'The programming language used by the preprocess script.',
    }),
    source: t.String({ description: 'The source code for the preprocess script.' }),
  },
  {
    example: { language: 'javascript', source: 'return event;' },
    title: 'SourcePreprocessScript',
    description: 'A script that runs before source events are mapped.',
  },
)

export const SourceEnvironmentSettingsSchema = t.Object(
  {
    mappings: t.Array(SourceEventActionMappingSchema, {
      description: 'Event action mappings configured for this source in the environment.',
    }),
    settings: t.Object(
      {
        endpoint: t.Optional(
          t.String({
            description: 'The public endpoint that receives source events for this environment.',
          }),
        ),
        enforce_idempotency: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Whether the source processes events idempotently (CDP legacy sources only).',
            }),
            t.Null(),
          ]),
        ),
        enforce_verification: t.Optional(t.Boolean()),
        event_type_path: t.Optional(t.Union([t.String(), t.Null()])),
        handle_identifies: t.Optional(
          t.Union([
            t.Boolean({
              description: 'Whether the source processes identify calls (CDP legacy sources only).',
            }),
            t.Null(),
          ]),
        ),
        idempotency_key_path: t.Optional(t.Union([t.String(), t.Null()])),
        preprocess_script: t.Optional(t.Union([SourcePreprocessScriptSchema, t.Null()])),
        timestamp_path: t.Optional(t.Union([t.String(), t.Null()])),
      },
      {
        description:
          'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
      },
    ),
    updated_at: t.Date({
      description: 'The timestamp of when these environment settings were last updated.',
    }),
  },
  {
    example: {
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
    title: 'SourceEnvironmentSettings',
    description: 'Environment-specific settings for a source.',
  },
)

export const SourceSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the source was created.' }),
    custom_image_url: t.Optional(
      t.Union([
        t.String({ description: 'An optional URL for a custom image representing the source.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the source.' }), t.Null()]),
    ),
    environment_settings: t.Record(t.String(), SourceEnvironmentSettingsSchema, {
      description: 'Per-environment settings keyed by environment slug.',
    }),
    key: t.String({ description: 'The unique key for the source within the project.' }),
    name: t.String({ description: 'The human-readable name of the source.' }),
    updated_at: t.Date({ description: 'The timestamp of when the source was last updated.' }),
  },
  {
    example: {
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
    title: 'Source',
    description: 'A source that receives external events and maps them to Knock actions.',
  },
)

export const WrappedSourceResponseSchema = t.Object(
  { source: SourceSchema },
  {
    example: {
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
    title: 'WrappedSourceResponse',
    description: 'Wraps the Source response under the `source` key.',
  },
)

export const RequestTemplateQueryParamsStringSchema = t.String({
  example: '{{ data.request_query_params }}',
  title: 'RequestTemplateQueryParamsString',
  description:
    'A template string that should resolve to a JSON object representing the query params.',
})

export const GuideActivationUrlPatternSchema = t.Object(
  {
    directive: t.UnionEnum(['allow', 'block'], {
      description: 'Whether to allow or block the guide at the specified location.',
      default: 'allow',
    }),
    pathname: t.Optional(
      t.String({
        example: '/dashboard/*',
        description: 'The URL pathname pattern to match against. Must be a valid URI path.',
      }),
    ),
    search: t.Optional(
      t.String({
        example: 'tab=settings&*',
        description:
          "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
      }),
    ),
  },
  {
    example: { directive: 'allow', pathname: '/dashboard/*', search: 'tab=settings' },
    title: 'GuideActivationUrlPattern',
    description:
      "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
  },
)

export const GuideStepSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'A name for the step.' })),
    ref: t.String({
      example: 'welcome-step',
      description:
        'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    schema_key: t.String({
      example: 'tooltip',
      description: 'The key of the template schema to use for this step.',
    }),
    schema_semver: t.String({
      example: '1.0.0',
      description: 'The semantic version of the template schema to use.',
    }),
    schema_variant_key: t.String({
      example: 'default',
      description: 'The key of the template schema variant to use.',
    }),
    values: t.Optional(
      t.Object(
        {},
        {
          example: { text_field: 'value' },
          description:
            "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
        },
      ),
    ),
  },
  {
    example: {
      name: 'Welcome to the App',
      ref: 'welcome-step',
      schema_key: 'tooltip',
      schema_semver: '1.0.0',
      schema_variant_key: 'default',
      values: { text_field: 'value' },
    },
    title: 'GuideStep',
    description: 'A step in a guide that corresponds to a piece of UI and its content.',
  },
)

export const GuideRequestSchema = t.Object(
  {
    activation_url_patterns: t.Optional(
      t.Array(GuideActivationUrlPatternSchema, {
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      }),
    ),
    archived_at: t.Optional(
      t.Union([t.Date({ description: 'The timestamp of when the guide was archived.' }), t.Null()]),
    ),
    channel_key: t.String({ description: 'The key of the channel in which the guide exists.' }),
    deleted_at: t.Optional(
      t.Union([t.Date({ description: 'The timestamp of when the guide was deleted.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    guide_audience_conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      }),
    ),
    name: t.String({
      description: 'A name for the guide. Must be at maximum 255 characters in length.',
    }),
    steps: t.Array(GuideStepSchema, { description: 'A list of guide step objects in the guide.' }),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    target_audience_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The key of the target audience for the guide. When not set, will default to targeting all users.',
        }),
        t.Null(),
      ]),
    ),
    target_property_conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      }),
    ),
  },
  {
    example: {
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
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    },
    title: 'GuideRequest',
    description: 'A request to create or update a guide.',
  },
)

export const WebhookSchema = t.Object(
  {
    active: t.Boolean({ description: 'Whether the webhook is currently active.' }),
    created_at: t.Date({ description: 'The timestamp of when the webhook was created.' }),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the webhook.' }), t.Null()]),
    ),
    event_types: t.Array(t.String(), {
      description:
        'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
    }),
    id: t.String({ format: 'uuid', description: 'The unique identifier for the webhook.' }),
    secret_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({ description: 'The timestamp of when the webhook was last updated.' }),
    url: t.String({ description: 'The URL that the webhook will send events to.' }),
  },
  {
    example: {
      active: true,
      created_at: '2021-01-01T00:00:00Z',
      description: 'My webhook endpoint',
      event_types: ['message.sent', 'message.delivered'],
      id: '01234567-89ab-cdef-0123-456789abcdef',
      updated_at: '2021-01-01T00:00:00Z',
      url: 'https://example.com/webhooks',
    },
    title: 'Webhook',
    description: 'An outbound webhook that receives event notifications.',
  },
)

export const MemberUserSchema = t.Object(
  {
    avatar_url: t.Optional(
      t.Union([t.String({ description: "The URL of the user's avatar image." }), t.Null()]),
    ),
    created_at: t.Date({ description: 'The timestamp of when the user was created.' }),
    email: t.String({ format: 'email', description: "The user's email address." }),
    id: t.String({ format: 'uuid', description: "The user's unique identifier." }),
    name: t.Optional(t.Union([t.String({ description: "The user's display name." }), t.Null()])),
    updated_at: t.Date({ description: 'The timestamp of when the user was last updated.' }),
  },
  {
    example: {
      avatar_url: 'https://www.gravatar.com/avatar/abc123',
      created_at: '2024-01-10T08:00:00Z',
      email: 'jane@example.com',
      id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
      name: 'Jane Doe',
      updated_at: '2024-06-18T12:00:00Z',
    },
    title: 'MemberUser',
    description:
      'Information about a user within the Knock dashboard. Not to be confused with an external user (recipient) of a workflow.',
  },
)

export const GoalCompletedEventSchema = t.Object(
  {
    event_type: t.Literal('goal_completed', {
      example: 'goal_completed',
      description: 'The type of event.',
    }),
  },
  {
    example: { event_type: 'goal_completed' },
    title: 'GoalCompletedEvent',
    description: "The workflow's attached goal completed.",
  },
)

export const ExitCriteriaIntegrationSourceEventSchema = t.Object(
  {
    event_key: t.String({ example: 'order.updated', description: 'The name of the event.' }),
    event_type: t.Literal('integration_source', {
      example: 'integration_source',
      description: 'The type of event.',
    }),
    integration_source_key: t.String({
      example: 'segment',
      description: 'The key of the integration source that emits the event.',
    }),
    recipient_path: t.String({
      example: 'body.userId',
      description:
        'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
    }),
  },
  {
    example: {
      event_key: 'order.updated',
      event_type: 'integration_source',
      integration_source_key: 'segment',
      recipient_path: 'body.userId',
    },
    title: 'ExitCriteriaIntegrationSourceEvent',
    description: 'An integration source event that exits the run.',
  },
)

export const ExitCriteriaSchema = t.Union([
  t.Array(
    t.Object(
      {
        event: t.Union(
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
        match_conditions: t.Optional(
          t.Array(ConditionGroupSchema, {
            description:
              'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
          }),
        ),
      },
      { description: 'A goal condition: an event plus optional match conditions.' },
    ),
    {
      maxItems: 5,
      example: [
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
      title: 'ExitCriteria',
      description:
        'Exits in-flight workflow runs when any entry matches. Each entry is a goal condition. At most five entries.',
    },
  ),
  t.Null(),
])

export const AudienceTriggerSchema = t.Object(
  {
    audience_action_type: t.Literal('member_added', {
      description: 'The action type that triggers the workflow.',
    }),
    audience_key: t.String({
      description: 'The unique key of the audience that triggers the workflow.',
    }),
    type: t.Literal('audience', { description: 'The trigger event type.' }),
  },
  {
    example: { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    title: 'AudienceTrigger',
    description:
      'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
  },
)

export const TriggerParametersSchema = t.Union([
  t.Object(
    {
      actor: t.Optional(
        t.Union([
          t.String({
            description: 'A liquid template string that will be evaluated to determine the actor.',
          }),
          t.Null(),
        ]),
      ),
      cancellation_key: t.Optional(
        t.Union([
          t.String({
            description:
              'A liquid template string that will be evaluated to determine the cancellation key.',
          }),
          t.Null(),
        ]),
      ),
      data: t.Optional(
        t.Union([
          t.String({
            description:
              'A liquid template string that will be evaluated and passed as the data payload.',
          }),
          t.Null(),
        ]),
      ),
      recipients: t.Optional(
        t.Union([
          t.String({
            description: 'A liquid template string that will be evaluated to determine recipients.',
          }),
          t.Null(),
        ]),
      ),
      tenant: t.Optional(
        t.Union([
          t.String({
            description: 'A liquid template string that will be evaluated to determine the tenant.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      example: {
        actor: '{{ event.actorId }}',
        data: '{{ event.data }}',
        recipients: '[{{ event.userId }}]',
      },
      title: 'TriggerParameters',
      description: 'Optional parameters to customize the triggered workflow run.',
    },
  ),
  t.Null(),
])

export const SourceEventTriggerSchema = t.Object(
  {
    event_name: t.String({ description: 'The name of the event that triggers the workflow.' }),
    event_type: t.Literal('track', {
      description: "The type of event. Currently only 'track' is supported.",
    }),
    integration_source_id: t.String({
      format: 'uuid',
      description: 'The ID of the integration source that emits the event.',
    }),
    trigger_parameters: t.Optional(TriggerParametersSchema),
    type: t.Literal('source_event', { description: 'The trigger event type.' }),
  },
  {
    example: {
      event_name: 'user.signed_up',
      event_type: 'track',
      integration_source_id: '123e4567-e89b-12d3-a456-426614174000',
      trigger_parameters: { data: '{{ event.data }}', recipients: '[{{ event.userId }}]' },
      type: 'source_event',
    },
    title: 'SourceEventTrigger',
    description:
      'A source event trigger that triggers the workflow when an event is received from an integration source. Read more in the [docs](https://docs.knock.app/integrations/sources/streams).',
  },
)

export const WorkflowTriggerEventsSchema = t.Union(
  [AudienceTriggerSchema, SourceEventTriggerSchema],
  {
    example: { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    title: 'WorkflowTriggerEvents',
    description:
      'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
  },
)

export const ShowWorkflowResponseSchema = t.Object(
  {
    active: t.Boolean({
      description:
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
    }),
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    created_at: t.Date({
      description: 'The timestamp of when the workflow was created. (read-only).',
    }),
    created_by: t.Optional(
      t.Union([MemberUserSchema, t.Unknown()], {
        description:
          'Information about the user who created the workflow. Only included in detailed views. (read-only).',
      }),
    ),
    deleted_at: t.Optional(
      t.Date({ description: 'The timestamp of when the workflow was deleted. (read-only).' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the workflow exists. (read-only).',
    }),
    exit_criteria: t.Optional(ExitCriteriaSchema),
    key: t.String({
      description:
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: t.Optional(
      t.Object(
        {
          is_commercial: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether the workflow is commercial. Defaults to false.',
            }),
          ),
          override_preferences: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    sha: t.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: t.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: t.Optional(
      t.Object(
        {},
        {
          description:
            "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        },
      ),
    ),
    trigger_events: t.Optional(
      t.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: t.Optional(
      t.UnionEnum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'], {
        example: 'every_trigger',
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        default: undefined,
      }),
    ),
    updated_at: t.Date({
      description: 'The timestamp of when the workflow was last updated. (read-only).',
    }),
    updated_by: t.Optional(
      t.Union([MemberUserSchema, t.Unknown()], {
        description:
          'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
      }),
    ),
    valid: t.Boolean({
      description: 'Whether the workflow and its steps are in a valid state. (read-only).',
    }),
  },
  {
    example: {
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
    title: 'ShowWorkflowResponse',
    description: 'A workflow object.',
  },
)

export const StaticAudienceRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'A description of the audience.' }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The name of the audience.' }),
    type: t.Literal('static', {
      description: 'The type of audience. Set to `static` for static audiences.',
    }),
  },
  {
    example: {
      description: 'Manually managed list of beta testers',
      name: 'Beta users',
      type: 'static',
    },
    title: 'StaticAudienceRequest',
    description: 'Request body for creating/updating a static audience.',
  },
)

export const AudienceConditionSchema = t.Object(
  {
    argument: t.Optional(
      t.Union([
        t.String({
          example: 'premium',
          description:
            'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
        }),
        t.Null(),
      ]),
    ),
    operator: t.UnionEnum(
      [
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
      ],
      {
        example: 'equal_to',
        description:
          "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
        default: undefined,
      },
    ),
    property: t.String({
      example: 'recipient.plan',
      description:
        'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
    }),
  },
  {
    example: { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
    title: 'AudienceCondition',
    description: 'A condition to evaluate for audience membership.',
  },
)

export const DynamicAudienceRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'A description of the audience.' }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The name of the audience.' }),
    segments: t.Optional(
      t.Array(
        t.Object({
          conditions: t.Array(AudienceConditionSchema, {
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
    type: t.Literal('dynamic', {
      description: 'The type of audience. Set to `dynamic` for dynamic audiences.',
    }),
  },
  {
    example: {
      description: 'Users on the premium plan',
      name: 'Premium users',
      segments: [
        { conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }] },
      ],
      type: 'dynamic',
    },
    title: 'DynamicAudienceRequest',
    description: 'Request body for creating/updating a dynamic audience.',
  },
)

export const AudienceRequestSchema = t.Union(
  [StaticAudienceRequestSchema, DynamicAudienceRequestSchema],
  {
    example: {
      description: 'Users on the premium plan',
      name: 'Premium users',
      segments: [
        { conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }] },
      ],
      type: 'dynamic',
    },
    title: 'AudienceRequest',
    description:
      'An audience object with attributes to create or update an audience. Use `type: static` for audiences with explicitly managed members, or `type: dynamic` for audiences with segment-based membership.',
  },
)

export const InlineIdentifyUserRequestSchema = t.Object(
  {
    email: t.Optional(
      t.Union([t.String({ description: 'The email address to set on the user.' }), t.Null()]),
    ),
    id: t.String({ description: 'The ID of the user.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'The display name to set on the user.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    example: { email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' },
    title: 'InlineIdentifyUserRequest',
    description:
      'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
  },
)

export const WorkflowSchema = t.Object(
  {
    active: t.Boolean({
      description:
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
    }),
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    created_at: t.Date({
      description: 'The timestamp of when the workflow was created. (read-only).',
    }),
    deleted_at: t.Optional(
      t.Date({ description: 'The timestamp of when the workflow was deleted. (read-only).' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the workflow exists. (read-only).',
    }),
    exit_criteria: t.Optional(ExitCriteriaSchema),
    key: t.String({
      description:
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: t.Optional(
      t.Object(
        {
          is_commercial: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether the workflow is commercial. Defaults to false.',
            }),
          ),
          override_preferences: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    sha: t.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    steps: t.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: t.Optional(
      t.Object(
        {},
        {
          description:
            "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        },
      ),
    ),
    trigger_events: t.Optional(
      t.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: t.Optional(
      t.UnionEnum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'], {
        example: 'every_trigger',
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        default: undefined,
      }),
    ),
    updated_at: t.Date({
      description: 'The timestamp of when the workflow was last updated. (read-only).',
    }),
    valid: t.Boolean({
      description: 'Whether the workflow and its steps are in a valid state. (read-only).',
    }),
  },
  {
    example: {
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
    title: 'Workflow',
    description:
      'A workflow object. Read more in the [docs](https://docs.knock.app/concepts/workflows).',
  },
)

export const WarehouseSyncChangeTrackingSchema = t.Object(
  {
    is_deleted_column: t.Optional(
      t.Union([
        t.String({
          description:
            'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
        }),
        t.Null(),
      ]),
    ),
    last_modified_column: t.Optional(
      t.Union([
        t.String({
          description:
            'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { is_deleted_column: 'is_deleted', last_modified_column: 'updated_at' },
    title: 'WarehouseSyncChangeTracking',
    description: 'How the sync detects changed and deleted rows.',
  },
)

export const WarehouseSyncMappingSchema = t.Object(
  {
    on_null: t.Optional(
      t.UnionEnum(['set_null', 'preserve'], {
        description:
          'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
        default: 'set_null',
      }),
    ),
    source_column: t.String({
      description:
        'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
    }),
    target_field: t.String({ description: 'The Knock field to write the value to.' }),
  },
  {
    example: { on_null: 'set_null', source_column: 'email', target_field: 'email' },
    title: 'WarehouseSyncMapping',
    description: 'Maps one column from the warehouse to one field in Knock.',
  },
)

export const WarehouseSyncSourceSchema = t.Object(
  {
    mode: t.UnionEnum(['relation', 'sql'], {
      description: 'Whether the sync reads a table or view, or a SQL query.',
      default: undefined,
    }),
    name: t.Optional(
      t.Union([
        t.String({
          description: 'The name of the table or view. Required when `mode` is `relation`.',
        }),
        t.Null(),
      ]),
    ),
    query: t.Optional(
      t.Union([
        t.String({ description: 'The SQL query to read. Required when `mode` is `sql`.' }),
        t.Null(),
      ]),
    ),
    schema: t.Optional(
      t.Union([
        t.String({
          description: 'The schema of the table or view. Required when `mode` is `relation`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
    title: 'WarehouseSyncSource',
    description:
      'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
  },
)

export const WarehouseSyncTargetSchema = t.Union([
  t.Object(
    {
      audience_key: t.Optional(
        t.Union([
          t.String({ description: 'The key of the static audience the rows become members of.' }),
          t.Null(),
        ]),
      ),
      collection: t.Optional(
        t.Union([
          t.String({ description: 'The object collection the rows are written to.' }),
          t.Null(),
        ]),
      ),
    },
    {
      example: { collection: 'projects' },
      title: 'WarehouseSyncTarget',
      description:
        'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
    },
  ),
  t.Null(),
])

export const WarehouseSyncSchema = t.Object(
  {
    change_tracking: t.Optional(WarehouseSyncChangeTrackingSchema),
    created_at: t.Date({ description: 'When the sync was created. (read-only).' }),
    description: t.Optional(
      t.Union([
        t.String({
          description: 'An optional description of the sync. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    enabled: t.Boolean({ description: 'Whether the sync runs on its schedule.' }),
    environment: t.String({
      description: 'The slug of the environment the sync belongs to. (read-only).',
    }),
    frequency_minutes: t.UnionEnum([10, 15, 60, 360, 720, 1440], {
      description: 'How often the sync runs, in minutes.',
      default: undefined,
    }),
    has_unpublished_changes: t.Boolean({
      description: "Whether the sync has a draft that hasn't been published.",
    }),
    key: t.String({ description: 'The unique key of the sync in its environment.' }),
    last_failure: t.Optional(
      t.Union([
        t.Object(
          {
            message: t.Optional(t.String({ description: 'What went wrong.' })),
            stage: t.Optional(
              t.UnionEnum(['extract', 'load', 'apply'], {
                description:
                  'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
                default: undefined,
              }),
            ),
          },
          { description: 'The last run failure, cleared when a run succeeds.' },
        ),
        t.Null(),
      ]),
    ),
    last_published_at: t.Optional(
      t.Union([t.Date({ description: 'When the sync was last published.' }), t.Null()]),
    ),
    mappings: t.Array(WarehouseSyncMappingSchema, {
      description: 'How columns map to Knock fields.',
    }),
    name: t.String({
      description:
        'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
    primary_key_column: t.Optional(
      t.Union([
        t.String({ description: 'The column that uniquely identifies each row.' }),
        t.Null(),
      ]),
    ),
    publish_error: t.Optional(
      t.Union([
        t.String({ description: "Why the last publish didn't go live, when it failed." }),
        t.Null(),
      ]),
    ),
    sha: t.String({ description: "The SHA hash of the sync's definition. (read-only)." }),
    source: t.Optional(WarehouseSyncSourceSchema),
    status: t.UnionEnum(
      ['draft', 'publishing', 'delivery_failed', 'paused', 'needs_attention', 'live'],
      { description: 'The status of the sync.', default: undefined },
    ),
    target: t.Optional(WarehouseSyncTargetSchema),
    target_type: t.UnionEnum(
      ['user', 'tenant', 'object', 'static_audience_membership', 'subscription'],
      {
        description: "What each row becomes in Knock. Can't change after creation.",
        default: undefined,
      },
    ),
    updated_at: t.Date({ description: 'When the returned version was saved. (read-only).' }),
    version_id: t.String({
      format: 'uuid',
      description:
        'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
    }),
    warehouse_key: t.String({
      description: "The key of the warehouse the sync reads from. Can't change after creation.",
    }),
  },
  {
    example: {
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
    title: 'WarehouseSync',
    description:
      'A warehouse sync reads rows from a warehouse on a schedule and writes them to Knock as users, tenants, objects, audience members, or subscriptions.',
  },
)

export const GoalResourceAttachmentSchema = t.Object(
  {
    attribution_window_days: t.Integer({
      minimum: 1,
      maximum: 30,
      description:
        'The number of days after a message is sent in which a goal completion is attributed to it.',
    }),
    goal_key: t.String({ description: 'The key of the attached goal.' }),
    resource_key: t.String({ description: 'The key of the workflow, guide, or broadcast.' }),
    resource_type: t.UnionEnum(['workflow', 'guide', 'broadcast'], {
      description: 'The type of resource the goal is attached to.',
      default: undefined,
    }),
  },
  {
    example: {
      attribution_window_days: 7,
      goal_key: 'trial-conversion',
      resource_key: 'trial-onboarding',
      resource_type: 'workflow',
    },
    title: 'GoalResourceAttachment',
    description:
      'A goal attached to a workflow, guide, or broadcast in one environment. An attachment goes live without a commit.',
  },
)

export const VariableSchema = t.Object(
  {
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the variable.' }), t.Null()]),
    ),
    environment_values: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Null()]), {
        description:
          'A map of environment slugs to their override values. Only present for project-scoped responses.',
      }),
    ),
    inserted_at: t.Date({ description: 'The timestamp of when the variable was created.' }),
    key: t.String({ description: 'The key of the variable.' }),
    type: t.UnionEnum(['public', 'secret'], {
      description: 'The type of the variable.',
      default: 'public',
    }),
    updated_at: t.Date({ description: 'The timestamp of when the variable was last updated.' }),
    value: t.Optional(
      t.Union([
        t.String({
          description:
            'The default value of the variable. For secret variables, this is obfuscated.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      description: 'This is a description of my variable.',
      environment_values: { development: 'dev_value', production: 'prod_value' },
      inserted_at: '2021-01-01T00:00:00Z',
      key: 'my_variable',
      type: 'public',
      updated_at: '2021-01-01T00:00:00Z',
      value: 'my_value',
    },
    title: 'Variable',
    description: 'An environment variable object.',
  },
)

export const PaginatedVariableResponseSchema = t.Object(
  {
    entries: t.Array(VariableSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedVariableResponse',
    description: 'A paginated list of Variable. Contains a list of entries and page information.',
  },
)

export const WarehouseSchema = t.Object(
  {
    connection_error: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
          },
        ),
        t.Null(),
      ]),
    ),
    connection_settings: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
          },
        ),
        t.Null(),
      ]),
    ),
    connection_status: t.UnionEnum(
      ['not_configured', 'key_not_installed', 'failed', 'connecting', 'untested', 'connected'],
      { description: "The status of the warehouse's connection.", default: undefined },
    ),
    created_at: t.Date({ description: 'When the warehouse was created.' }),
    key: t.String({ description: 'The unique key of the warehouse.' }),
    last_tested_at: t.Optional(
      t.Union([t.Date({ description: 'When the connection was last tested.' }), t.Null()]),
    ),
    name: t.String({ description: 'The name of the warehouse.' }),
    type: t.UnionEnum(['redshift', 'snowflake', 'postgres', 'bigquery'], {
      description: 'The type of data warehouse.',
      default: undefined,
    }),
    updated_at: t.Date({ description: 'When the warehouse was last updated.' }),
  },
  {
    example: {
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
    title: 'Warehouse',
    description:
      'A warehouse is one database in your data warehouse that Knock reads from. Warehouses belong to the project and are shared by every environment.',
  },
)

export const DetachGoalResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the detach operation.' }) },
  {
    example: { result: 'success' },
    title: 'DetachGoalResponse',
    description: 'The response from detaching a goal.',
  },
)

export const WrappedTranslationResponseSchema = t.Object(
  { translation: TranslationSchema },
  {
    example: {
      translation: {
        content: '{"hello":"Hello, world!"}',
        format: 'json',
        inserted_at: '2021-01-01T00:00:00Z',
        locale_code: 'en',
        namespace: 'my_app',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
    title: 'WrappedTranslationResponse',
    description: 'Wraps the Translation response under the `translation` key.',
  },
)

export const WorkflowBranchStepBranchSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description: 'A set of conditions to be evaluated for this branch.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'The name of the branch.', description: 'The name of the branch.' }),
    ),
    steps: t.Optional(
      t.Array(WorkflowStepSchema, {
        description: 'A list of steps that will be executed if the branch is chosen.',
      }),
    ),
    terminates: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      }),
    ),
  },
  {
    example: {
      conditions: {
        all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
      },
      name: 'Pro plan',
      steps: [],
      terminates: false,
    },
    title: 'WorkflowBranchStepBranch',
    description: 'A branch in a branch step.',
  },
)

export const WrappedEmailLayoutRequestRequestSchema = t.Object(
  { email_layout: EmailLayoutRequestSchema },
  {
    example: {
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
    title: 'WrappedEmailLayoutRequestRequest',
    description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
  },
)

export const ChannelGroupRuleRequestSchema = t.Object(
  {
    argument: t.Optional(
      t.Union([
        t.String({
          description:
            'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        }),
        t.Null(),
      ]),
    ),
    channel_key: t.String({ description: 'The key of the channel this rule applies to.' }),
    index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The order index of this rule within the channel group.',
      }),
    ),
    operator: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          {
            example: 'equal_to',
            description:
              'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    rule_type: t.UnionEnum(['if', 'unless', 'always'], {
      description:
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      default: undefined,
    }),
    variable: t.Optional(
      t.Union([
        t.String({
          description:
            'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { channel_key: 'email-channel', index: 0, rule_type: 'always' },
    title: 'ChannelGroupRuleRequest',
    description:
      'A rule that determines if a channel should be executed as part of a channel group.',
  },
)

export const ChannelGroupRequestSchema = t.Object(
  {
    channel_rules: t.Optional(
      t.Array(ChannelGroupRuleRequestSchema, {
        description: 'Rules for determining which channels should be used.',
      }),
    ),
    channel_type: t.UnionEnum(
      ['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'],
      { description: 'The type of channels contained in this group.', default: undefined },
    ),
    name: t.String({ description: 'The human-readable name of the channel group.' }),
    operator: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description:
          "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
        default: undefined,
      }),
    ),
    visible_in: t.Optional(
      t.Array(t.UnionEnum(['workflow', 'broadcast'], { default: undefined }), {
        description:
          'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
      }),
    ),
  },
  {
    example: {
      channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
      channel_type: 'push',
      name: 'Push Notification Group',
      operator: 'any',
    },
    title: 'ChannelGroupRequest',
    description: 'A request to create or update a channel group.',
  },
)

export const WrappedChannelGroupRequestRequestSchema = t.Object(
  { channel_group: ChannelGroupRequestSchema },
  {
    example: {
      channel_group: {
        channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
        channel_type: 'push',
        name: 'Push Notification Group',
        operator: 'any',
      },
    },
    title: 'WrappedChannelGroupRequestRequest',
    description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
  },
)

export const StaticAudienceSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the audience was created.' }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'A description of the audience.' }),
        t.Null(),
      ]),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the audience exists.',
    }),
    key: t.String({ description: 'The unique key of the audience.' }),
    name: t.String({ description: 'The name of the audience.' }),
    sha: t.Optional(
      t.Union([t.String({ description: 'The SHA hash of the audience data.' }), t.Null()]),
    ),
    type: t.Literal('static', {
      description: 'The type of audience. Always `static` for static audiences.',
    }),
    updated_at: t.Date({ description: 'The timestamp of when the audience was last updated.' }),
  },
  {
    example: {
      created_at: '2024-01-15T10:30:00Z',
      description: 'Users participating in the beta program.',
      environment: 'development',
      key: 'beta-testers',
      name: 'Beta testers',
      sha: 'a1b2c3d4e5f6',
      type: 'static',
      updated_at: '2024-06-20T14:45:00Z',
    },
    title: 'StaticAudience',
    description: 'A static audience where members are explicitly added or removed via the API.',
  },
)

export const DynamicAudienceSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the audience was created.' }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'A description of the audience.' }),
        t.Null(),
      ]),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the audience exists.',
    }),
    key: t.String({ description: 'The unique key of the audience.' }),
    name: t.String({ description: 'The name of the audience.' }),
    segments: t.Array(
      t.Object({
        conditions: t.Array(AudienceConditionSchema, {
          description: 'A list of conditions within this segment, joined by AND.',
        }),
      }),
      {
        description:
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
      },
    ),
    sha: t.Optional(
      t.Union([t.String({ description: 'The SHA hash of the audience data.' }), t.Null()]),
    ),
    type: t.Literal('dynamic', {
      description: 'The type of audience. Always `dynamic` for dynamic audiences.',
    }),
    updated_at: t.Date({ description: 'The timestamp of when the audience was last updated.' }),
  },
  {
    example: {
      created_at: '2024-01-15T10:30:00Z',
      description: 'Customers who signed up in the last 30 days.',
      environment: 'development',
      key: 'new-customers',
      name: 'New customers',
      segments: [
        {
          conditions: [
            { argument: '30_days_ago', operator: 'greater_than', property: 'recipient.created_at' },
          ],
        },
      ],
      sha: 'a1b2c3d4e5f6',
      type: 'dynamic',
      updated_at: '2024-06-20T14:45:00Z',
    },
    title: 'DynamicAudience',
    description:
      'A dynamic audience where membership is determined by segment conditions evaluated at runtime.',
  },
)

export const AudienceSchema = t.Union([StaticAudienceSchema, DynamicAudienceSchema], {
  example: {
    created_at: '2024-01-15T10:30:00Z',
    description: 'Customers who signed up in the last 30 days.',
    environment: 'development',
    key: 'new-customers',
    name: 'New customers',
    segments: [
      {
        conditions: [
          { argument: '30_days_ago', operator: 'greater_than', property: 'recipient.created_at' },
        ],
      },
    ],
    sha: 'a1b2c3d4e5f6',
    type: 'dynamic',
    updated_at: '2024-06-20T14:45:00Z',
  },
  title: 'Audience',
  description:
    'An audience defines a set of users that can be targeted for notifications. Can be either a `StaticAudience` (members explicitly added/removed) or a `DynamicAudience` (members determined by segment conditions).',
})

export const PaginatedAudienceResponseSchema = t.Object(
  {
    entries: t.Array(AudienceSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedAudienceResponse',
    description: 'A paginated list of Audience. Contains a list of entries and page information.',
  },
)

export const RequestTemplateQueryParamsSchema = t.Union(
  [
    t.String({
      example: '{{ data.request_query_params }}',
      title: 'RequestTemplateQueryParamsString',
      description:
        'A template string that should resolve to a JSON object representing the query params.',
    }),
    t.Array(
      t.Object({
        key: t.String({ example: 'key', description: 'The key of the query param.' }),
        value: t.String({ example: 'value', description: 'The value of the query param.' }),
      }),
      {
        example: [{ key: 'key', value: 'value' }],
        title: 'RequestTemplateQueryParamsArray',
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
      },
    ),
  ],
  {
    example: [{ key: 'key', value: 'value' }],
    title: 'RequestTemplateQueryParams',
    description:
      'The query params of the request. Can be a template string or a list of key-value pairs.',
  },
)

export const EnvironmentDefaultsPreferenceSetSchema = t.Union([
  t.Object(
    {
      categories: t.Optional(
        t.Object(
          {},
          {
            description:
              'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          },
        ),
      ),
      channel_types: t.Optional(
        t.Object(
          {},
          {
            description:
              'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
          },
        ),
      ),
      channels: t.Optional(
        t.Object(
          {},
          { description: 'A map of channel ID to a boolean or an object containing `conditions`.' },
        ),
      ),
      commercial_subscribed: t.Optional(
        t.Union([t.Boolean(), t.Object({})], {
          description:
            'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
        }),
      ),
      workflows: t.Optional(
        t.Object(
          {},
          {
            description:
              'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          },
        ),
      ),
    },
    {
      example: {
        categories: {
          marketing: false,
          transactional: { channel_types: { email: true, push: true } },
        },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
      title: 'EnvironmentDefaultsPreferenceSet',
      description:
        'A preference set applied to every recipient in the environment unless the recipient overrides it. The `__persistence_strategy__` and `__strategy__` keys are not supported, because defaults are always replaced in full.',
    },
  ),
  t.Null(),
])

export const WarehouseSyncRunSchema = t.Object(
  {
    ended_at: t.Optional(t.Union([t.Date({ description: 'When the run ended.' }), t.Null()])),
    error: t.Optional(
      t.Union([
        t.Object(
          {
            message: t.Optional(t.String({ description: 'What went wrong.' })),
            stage: t.Optional(
              t.UnionEnum(['extract', 'load', 'apply'], {
                description: 'Where the run failed.',
                default: undefined,
              }),
            ),
          },
          { description: 'Why the run failed.' },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({ description: 'The ID of the run.' }),
    load_id: t.Optional(
      t.Union([
        t.String({
          description:
            "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
        }),
        t.Null(),
      ]),
    ),
    records_errored: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many rows failed before reaching Knock.',
        }),
        t.Null(),
      ]),
    ),
    records_processed: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many changed rows were read from the warehouse.',
        }),
        t.Null(),
      ]),
    ),
    rows_applied: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many rows were applied in Knock.',
        }),
        t.Null(),
      ]),
    ),
    rows_failed: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many rows failed to apply in Knock.',
        }),
        t.Null(),
      ]),
    ),
    started_at: t.Optional(t.Union([t.Date({ description: 'When the run started.' }), t.Null()])),
    status: t.UnionEnum(['running', 'completed', 'completed_with_errors', 'failed'], {
      description: 'The status of the run.',
      default: undefined,
    }),
    submitted_at: t.Optional(
      t.Union([t.Date({ description: 'When the run was queued.' }), t.Null()]),
    ),
  },
  {
    example: {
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
    title: 'WarehouseSyncRun',
    description:
      'One run of a warehouse sync: reading changed rows from the warehouse, then applying them in Knock.',
  },
)

export const CloneGoalRequestSchema = t.Object(
  {
    environment: t.String({ description: 'The destination environment slug.' }),
    key: t.String({ description: 'The key for the cloned goal.' }),
    name: t.String({ description: 'The name for the cloned goal.' }),
  },
  {
    example: {
      environment: 'production',
      key: 'trial-conversion-copy',
      name: 'Trial Conversion Copy',
    },
    title: 'CloneGoalRequest',
    description: 'The destination key, name, and environment for the cloned goal.',
  },
)

export const WrappedCloneGoalRequestRequestSchema = t.Object(
  { clone: CloneGoalRequestSchema },
  {
    example: {
      clone: {
        environment: 'production',
        key: 'trial-conversion-copy',
        name: 'Trial Conversion Copy',
      },
    },
    title: 'WrappedCloneGoalRequestRequest',
    description: 'Wraps the CloneGoalRequest request under the clone key.',
  },
)

export const CreateEnvironmentRequestSchema = t.Object(
  {
    hide_pii_data: t.Optional(
      t.Boolean({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        default: false,
      }),
    ),
    label_color: t.Optional(
      t.Union([
        t.String({
          description:
            'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      maxLength: 255,
      description:
        "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
    }),
    preceding_environment: t.Optional(
      t.Union([
        t.String({
          description:
            'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      hide_pii_data: false,
      label_color: '#14B8A7',
      name: 'Staging',
      preceding_environment: 'development',
    },
    title: 'CreateEnvironmentRequest',
    description: 'A request to create an environment.',
  },
)

export const WarehouseSyncRequestSchema = t.Object(
  {
    change_tracking: t.Optional(WarehouseSyncChangeTrackingSchema),
    description: t.Optional(
      t.Union([
        t.String({
          description: 'An optional description of the sync. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    mappings: t.Optional(
      t.Array(WarehouseSyncMappingSchema, { description: 'How columns map to Knock fields.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
      }),
    ),
    primary_key_column: t.Optional(
      t.Union([
        t.String({ description: 'The column that uniquely identifies each row.' }),
        t.Null(),
      ]),
    ),
    source: t.Optional(WarehouseSyncSourceSchema),
    target: t.Optional(WarehouseSyncTargetSchema),
    target_type: t.Optional(
      t.UnionEnum(['user', 'tenant', 'object', 'static_audience_membership', 'subscription'], {
        description: "What each row becomes in Knock. Can't change after creation.",
        default: undefined,
      }),
    ),
    version_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
      }),
    ),
    warehouse_key: t.Optional(
      t.String({
        description: "The key of the warehouse the sync reads from. Can't change after creation.",
      }),
    ),
  },
  {
    example: {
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
    title: 'WarehouseSyncRequest',
    description:
      "A warehouse sync payload for upsert or validate. Fields left out keep their current values. `warehouse_key`, `target_type`, and `target` are required to create a sync and can't change after. Change `enabled` and `frequency_minutes` with the settings endpoint.",
  },
)

export const WrappedWarehouseSyncRequestResponseSchema = t.Object(
  { warehouse_sync: WarehouseSyncRequestSchema },
  {
    example: {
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
    title: 'WrappedWarehouseSyncRequestResponse',
    description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
  },
)

export const BroadcastSchema = t.Object(
  {
    archived_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the broadcast was archived.' }),
        t.Null(),
      ]),
    ),
    categories: t.Optional(
      t.Array(t.String(), { description: 'A list of categories that the broadcast belongs to.' }),
    ),
    created_at: t.Date({
      description: 'The timestamp of when the broadcast was created. (read-only).',
    }),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the broadcast exists. (read-only).',
    }),
    key: t.String({
      description:
        'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
    }),
    scheduled_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the broadcast is scheduled to be sent.' }),
        t.Null(),
      ]),
    ),
    sent_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the broadcast was sent. (read-only).' }),
        t.Null(),
      ]),
    ),
    settings: t.Optional(
      t.Object(
        {
          is_commercial: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether the broadcast is commercial. Defaults to true.',
            }),
          ),
          override_preferences: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            }),
          ),
        },
        { description: 'A map of broadcast settings.' },
      ),
    ),
    sha: t.String({ description: 'The SHA hash of the workflow data. (read-only).' }),
    status: t.UnionEnum(['draft', 'scheduled', 'sent'], {
      description: 'The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.',
      default: undefined,
    }),
    steps: t.Array(
      t.Union(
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
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      }),
    ),
    target_audience_key: t.Optional(
      t.String({ description: 'The key of the audience to target for this broadcast.' }),
    ),
    updated_at: t.Date({
      description: 'The timestamp of when the broadcast was last updated. (read-only).',
    }),
    valid: t.Boolean({
      description: 'Whether the broadcast and its steps are in a valid state. (read-only).',
    }),
  },
  {
    example: {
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
    title: 'Broadcast',
    description: 'A broadcast object.',
  },
)

export const PaginatedBroadcastResponseSchema = t.Object(
  {
    entries: t.Array(BroadcastSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedBroadcastResponse',
    description: 'A paginated list of Broadcast. Contains a list of entries and page information.',
  },
)

export const EmailLayoutSchema = t.Object(
  {
    branding_overrides: t.Optional(BrandingOverridesSchema),
    created_at: t.Date({ description: 'The timestamp of when the email layout was created.' }),
    environment: t.Optional(t.String({ description: 'The environment of the email layout.' })),
    footer_links: t.Optional(
      t.Array(
        t.Object({
          text: t.String({ description: 'The text to display as the link.' }),
          url: t.String({ description: 'The URL to link to.' }),
        }),
        { description: 'A list of one or more items to show in the footer of the email layout.' },
      ),
    ),
    html_layout: t.String({
      description: 'The complete HTML or MJML content of the email layout.',
    }),
    is_mjml: t.Optional(
      t.Boolean({
        description:
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
      }),
    ),
    key: t.String({ description: 'The unique key for this email layout.' }),
    name: t.String({ description: 'The human-readable name of this email layout.' }),
    sha: t.String({ description: 'The SHA of the email layout.' }),
    text_layout: t.String({ description: 'The complete plaintext content of the email layout.' }),
    updated_at: t.Optional(
      t.Date({ description: 'The timestamp of when the email layout was last updated.' }),
    ),
  },
  {
    example: {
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
    title: 'EmailLayout',
    description: 'A versioned email layout used within an environment.',
  },
)

export const PaginatedEmailLayoutResponseSchema = t.Object(
  {
    entries: t.Array(EmailLayoutSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedEmailLayoutResponse',
    description:
      'A paginated list of EmailLayout. Contains a list of entries and page information.',
  },
)

export const WrappedBroadcastResponseSchema = t.Object(
  { broadcast: BroadcastSchema },
  {
    example: {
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
    title: 'WrappedBroadcastResponse',
    description: 'Wraps the Broadcast response under the `broadcast` key.',
  },
)

export const RunWorkflowResponseSchema = t.Object(
  { workflow_run_id: t.String({ format: 'uuid', description: 'The ID of the workflow run.' }) },
  {
    example: { workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' },
    title: 'RunWorkflowResponse',
    description: 'A response to a run workflow request.',
  },
)

export const ChannelEnvironmentSettingsSchema = t.Object(
  {
    channel_settings: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({
      format: 'uuid',
      description: 'The unique identifier for these environment settings.',
    }),
    is_sandbox: t.Boolean({
      description:
        'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
    }),
    is_valid: t.Boolean({
      description:
        'Whether the channel configuration is valid and ready to send messages in this environment.',
    }),
    provider_settings: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    title: 'ChannelEnvironmentSettings',
    description: 'Environment-specific settings for a channel.',
  },
)

export const ChannelSchema = t.Object(
  {
    archived_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the channel was deleted.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'The timestamp of when the channel was created.' }),
    custom_icon_url: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ description: "Optional description of the channel's purpose or usage." }),
        t.Null(),
      ]),
    ),
    environment_settings: t.Optional(
      t.Union([
        t.Record(t.String(), ChannelEnvironmentSettingsSchema, {
          description:
            "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
        }),
        t.Null(),
      ]),
    ),
    id: t.String({ description: 'The unique identifier for the channel.' }),
    key: t.String({
      description: 'Unique identifier for the channel within a project (immutable once created).',
    }),
    name: t.String({ description: 'The human-readable name of the channel.' }),
    provider: t.String({
      description:
        'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
    }),
    type: t.UnionEnum(
      ['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'],
      {
        description: 'The type of channel, determining what kind of messages it can send.',
        default: undefined,
      },
    ),
    updated_at: t.Date({ description: 'The timestamp of when the channel was last updated.' }),
    visible_in: t.Optional(
      t.Array(t.UnionEnum(['workflow', 'broadcast'], { default: undefined }), {
        description:
          'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
      }),
    ),
  },
  {
    example: {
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
    title: 'Channel',
    description: 'A configured channel, which is a way to route messages to a provider.',
  },
)

export const ChannelGroupRuleSchema = t.Object(
  {
    argument: t.Optional(
      t.Union([
        t.String({
          description:
            'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        }),
        t.Null(),
      ]),
    ),
    channel: ChannelSchema,
    created_at: t.Date({ description: 'The timestamp of when the rule was created.' }),
    index: t.Integer({
      maximum: 9007199254740991,
      description: 'The order index of this rule within the channel group.',
    }),
    operator: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          {
            example: 'equal_to',
            description:
              'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    rule_type: t.UnionEnum(['if', 'unless', 'always'], {
      description:
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      default: undefined,
    }),
    updated_at: t.Date({ description: 'The timestamp of when the rule was last updated.' }),
    variable: t.Optional(
      t.Union([
        t.String({
          description:
            'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    title: 'ChannelGroupRule',
    description:
      'A rule that determines if a channel should be executed as part of a channel group.',
  },
)

export const WrappedAudienceResponseSchema = t.Object(
  { audience: AudienceSchema },
  {
    example: {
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
    title: 'WrappedAudienceResponse',
    description: 'Wraps the Audience response under the `audience` key.',
  },
)

export const ArchiveWebhookResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveWebhookResponse',
    description: 'The response from archiving a webhook.',
  },
)

export const CommitSchema = t.Object(
  {
    author: t.Object(
      {
        email: t.String({ description: 'The email address of the commit author.' }),
        name: t.Optional(
          t.Union([t.String({ description: 'The name of the commit author.' }), t.Null()]),
        ),
      },
      {
        example: { email: 'john.doe@example.com', name: 'John Doe' },
        title: 'CommitAuthor',
        description: 'The author of the commit.',
      },
    ),
    commit_message: t.Optional(t.String({ description: 'The optional message about the commit.' })),
    created_at: t.Date({ description: 'The timestamp of when the commit was created.' }),
    environment: t.String({
      example: 'development',
      description: 'The environment of the commit.',
    }),
    id: t.String({ format: 'uuid', description: 'The unique identifier for the commit.' }),
    promote_group_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
      }),
      t.Null(),
    ]),
    promoted_from_commit_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
      }),
      t.Null(),
    ]),
    resource: t.Object(
      {
        identifier: t.String({ description: 'The unique identifier for the resource.' }),
        metadata: t.Optional(t.Union([TranslationCommitResourceMetadataSchema, t.Null()])),
        type: t.UnionEnum(
          [
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ],
          {
            example: 'workflow',
            description: 'The type of the resource object.',
            default: undefined,
          },
        ),
      },
      {
        example: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        title: 'CommitResource',
        description: 'The resource object associated with the commit.',
      },
    ),
  },
  {
    example: {
      author: { email: 'john.doe@example.com', name: 'John Doe' },
      commit_message: 'This is a commit message',
      created_at: '2021-01-01T00:00:00Z',
      environment: 'development',
      id: '123e4567-e89b-12d3-a456-426614174000',
      promote_group_id: null,
      promoted_from_commit_id: null,
      resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
    },
    title: 'Commit',
    description: 'A commit is a change to a resource within an environment, made by an author.',
  },
)

export const RevertCommitResponseSchema = t.Object(
  { commit: CommitSchema },
  {
    example: {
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
    title: 'RevertCommitResponse',
    description: 'The response from reverting a commit, with the new commit under `commit`.',
  },
)

export const PreviewPartialResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Union([
        t.String({
          description: 'The rendered partial content. Present when result is `success`.',
        }),
        t.Null(),
      ]),
    ),
    errors: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            field: t.Optional(
              t.Union([
                t.String({ description: 'The partial field that caused the error, if available.' }),
                t.Null(),
              ]),
            ),
            message: t.String({ description: 'A human-readable description of the error.' }),
          }),
          {
            description:
              'A list of errors encountered during rendering. Present when result is `error`.',
          },
        ),
        t.Null(),
      ]),
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'The result of the preview.',
      default: undefined,
    }),
    type: t.UnionEnum(['html', 'text', 'json', 'markdown'], {
      description: 'The partial type that was rendered.',
      default: undefined,
    }),
  },
  {
    example: { content: '<p>Hello, Jane!</p>', result: 'success', type: 'html' },
    title: 'PreviewPartialResponse',
    description: 'A response to a partial preview request.',
  },
)

export const ItemSchemaPropertySchema = t.Object(
  {
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the property.' }), t.Null()]),
    ),
    item_type: t.Optional(
      t.Union([
        t.String({
          description: 'The referenced item type when the property stores an item reference.',
        }),
        t.Null(),
      ]),
    ),
    key: t.String({ description: 'The property key.' }),
    preview_text: t.Optional(
      t.Union([t.String({ description: 'The property preview text.' }), t.Null()]),
    ),
    type: t.Optional(
      t.Union([
        t.String({ description: 'The primitive or referenced item type for the property.' }),
        t.Null(),
      ]),
    ),
    visible: t.Optional(
      t.Boolean({ description: 'Whether the property is visible in the schema management UI.' }),
    ),
  },
  {
    example: {
      description: "The user's current billing plan.",
      item_type: null,
      key: 'plan',
      preview_text: 'Enterprise',
      type: 'string',
      visible: true,
    },
    title: 'ItemSchemaProperty',
    description: 'A property definition within an item schema.',
  },
)

export const ItemSchemaSchema = t.Object(
  {
    item_id: t.Optional(
      t.Union([
        t.String({ description: 'The object collection key. Only present for object schemas.' }),
        t.Null(),
      ]),
    ),
    item_type: t.UnionEnum(['user', 'tenant', 'object'], {
      description: 'The item type the schema applies to.',
      default: undefined,
    }),
    properties: t.Array(ItemSchemaPropertySchema, {
      description: 'The managed properties for the schema.',
    }),
  },
  {
    example: {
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
    title: 'ItemSchema',
    description: 'A managed schema configuration for users, tenants, or objects.',
  },
)

export const PaginatedWarehouseSyncRunResponseSchema = t.Object(
  {
    entries: t.Array(WarehouseSyncRunSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedWarehouseSyncRunResponse',
    description:
      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
  },
)

export const BroadcastSendRequestSchema = t.Object(
  {
    send_at: t.Optional(
      t.Date({
        example: '2024-03-20T10:00:00Z',
        description:
          'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
      }),
    ),
  },
  {
    example: { send_at: '2024-03-20T10:00:00Z' },
    title: 'BroadcastSendRequest',
    description: 'A request to send or schedule a broadcast.',
  },
)

export const PaginatedWebhookResponseSchema = t.Object(
  {
    entries: t.Array(WebhookSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedWebhookResponse',
    description: 'A paginated list of Webhook. Contains a list of entries and page information.',
  },
)

export const TagSchema = t.Object(
  {
    color: t.Optional(
      t.Union([
        t.String({ description: 'An optional hex color for the tag (e.g. #3B82F6).' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'The timestamp of when the tag was created.' }),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the tag.' }), t.Null()]),
    ),
    name: t.String({ description: 'The unique name of the tag within a project.' }),
    updated_at: t.Date({ description: 'The timestamp of when the tag was last updated.' }),
  },
  {
    example: {
      color: '#3B82F6',
      created_at: '2021-01-01T00:00:00Z',
      description: 'Billing-related workflows',
      name: 'billing',
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'Tag',
    description: "A named tag in a project's resource-tag catalog.",
  },
)

export const WarehouseSyncSettingsRequestSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Whether the sync runs on its schedule.' })),
    frequency_minutes: t.Optional(
      t.UnionEnum([10, 15, 60, 360, 720, 1440], {
        description: 'How often the sync runs, in minutes.',
        default: undefined,
      }),
    ),
  },
  {
    example: { enabled: false, frequency_minutes: 1440 },
    title: 'WarehouseSyncSettingsRequest',
    description:
      "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
  },
)

export const WrappedGuideRequestRequestSchema = t.Object(
  { guide: GuideRequestSchema },
  {
    example: {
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
    title: 'WrappedGuideRequestRequest',
    description: 'Wraps the GuideRequest request under the guide key.',
  },
)

export const AuditLogActorSchema = t.Union([
  t.Object(
    {
      email: t.String({ description: 'The email address of the user.' }),
      id: t.String({ format: 'uuid', description: 'The unique identifier for the user.' }),
      name: t.Optional(t.Union([t.String({ description: 'The name of the user.' }), t.Null()])),
    },
    {
      example: {
        email: 'ada@example.com',
        id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
        name: 'Ada Lovelace',
      },
      title: 'AuditLogActor',
      description: 'The Knock user who performed the action.',
    },
  ),
  t.Null(),
])

export const BranchSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the branch was created.' }),
    deleted_at: t.Optional(
      t.Union([t.Date({ description: 'The timestamp of when the branch was deleted.' }), t.Null()]),
    ),
    last_commit_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of the most-recent commit in the branch.' }),
        t.Null(),
      ]),
    ),
    slug: t.String({ description: 'A unique slug for the branch. Cannot exceed 255 characters.' }),
    updated_at: t.Date({ description: 'The timestamp of when the branch was last updated.' }),
  },
  {
    example: {
      created_at: '2022-10-31T19:59:03Z',
      deleted_at: null,
      last_commit_at: '2022-10-31T19:59:03Z',
      slug: 'feature-branch',
      updated_at: '2022-10-31T19:59:03Z',
    },
    title: 'Branch',
    description: 'A branch object.',
  },
)

export const BroadcastRequestSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), { description: 'A list of categories that the broadcast belongs to.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    name: t.String({
      description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
    }),
    scheduled_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the broadcast is scheduled to be sent.' }),
        t.Null(),
      ]),
    ),
    settings: t.Optional(
      t.Object(
        {
          is_commercial: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether the broadcast is commercial. Defaults to true.',
            }),
          ),
          override_preferences: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            }),
          ),
        },
        { description: 'A map of broadcast settings.' },
      ),
    ),
    steps: t.Array(
      t.Union(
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
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
      }),
    ),
    target_audience_key: t.Optional(
      t.String({ description: 'The key of the audience to target for this broadcast.' }),
    ),
  },
  {
    example: {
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
    title: 'BroadcastRequest',
    description: 'A broadcast request for upserting a broadcast.',
  },
)

export const WrappedBroadcastRequestRequestSchema = t.Object(
  { broadcast: BroadcastRequestSchema },
  {
    example: {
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
    title: 'WrappedBroadcastRequestRequest',
    description: 'Wraps the BroadcastRequest request under the broadcast key.',
  },
)

export const SourceProviderResponseSchema = t.Object(
  {
    default_action_mappings: t.Optional(
      t.Array(
        t.Object({
          action_parameters: t.Object(
            {},
            { description: 'Action-specific data paths and options.' },
          ),
          action_type: t.UnionEnum(
            [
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
            ],
            {
              description: 'The action performed when the mapping matches a source event.',
              default: undefined,
            },
          ),
          event_type: t.String({ description: 'Event type to match.' }),
        }),
        {
          description:
            'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
        },
      ),
    ),
    default_settings: t.Object(
      {
        enforce_verification: t.Boolean({
          description: 'Whether the source should enforce webhook verification.',
        }),
        event_type_path: t.String({ description: 'Path to find the event type from the data.' }),
        idempotency_key_path: t.Optional(
          t.Union([
            t.String({ description: 'Path to find the idempotency key from the data.' }),
            t.Null(),
          ]),
        ),
        preprocessing_script: t.Optional(
          t.Union([
            t.Object({
              language: t.Literal('javascript', { description: 'Script language.' }),
              source: t.String({ description: 'Verification script source code.' }),
            }),
            t.Null(),
          ]),
        ),
        timestamp_path: t.Optional(
          t.Union([
            t.String({ description: 'Path to find the timestamp from the data.' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Default source settings for this provider.' },
    ),
    example_payloads: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Array(
            t.Object({
              body: t.Optional(
                t.Union([t.Object({}, { description: 'Example payload body.' }), t.Null()]),
              ),
              headers: t.Optional(
                t.Union([t.Object({}, { description: 'Example payload headers.' }), t.Null()]),
              ),
            }),
          ),
          { description: 'Example payloads keyed by event type.' },
        ),
        t.Null(),
      ]),
    ),
    key: t.String({ description: 'Provider key.' }),
    provider: t.Object(
      {
        branding: t.Optional(
          t.Union([
            t.Object({
              colors: t.Optional(
                t.Union([
                  t.Object({
                    primary: t.String({ description: 'Primary brand color.' }),
                    secondary: t.String({ description: 'Secondary brand color.' }),
                  }),
                  t.Null(),
                ]),
              ),
              icon_image: t.String({ description: 'Provider icon image URL or path.' }),
              wordmark_images: t.Object({
                dark: t.String({ description: 'Wordmark image URL or path for dark backgrounds.' }),
                light: t.String({
                  description: 'Wordmark image URL or path for light backgrounds.',
                }),
              }),
            }),
            t.Null(),
          ]),
        ),
        categories: t.Array(
          t.UnionEnum(
            [
              'Billing',
              'Infrastructure',
              'Analytics',
              'CRM',
              'Ecommerce',
              'Communications',
              'Identity',
            ],
            { default: undefined },
          ),
          { description: 'Provider categories for filtering and grouping.' },
        ),
        description: t.String({ description: 'Provider display description.' }),
        knock_tutorial_url: t.Optional(
          t.Union([
            t.String({ description: 'Knock tutorial URL for setting up the provider.' }),
            t.Null(),
          ]),
        ),
        name: t.String({ description: 'Provider display name.' }),
        webhook_config_deep_link: t.Optional(
          t.Union([t.String({ description: 'Provider webhook configuration URL.' }), t.Null()]),
        ),
        webhook_docs_url: t.String({ description: 'Provider webhook documentation URL.' }),
        website_url: t.Union([t.String({ description: 'Provider website URL.' }), t.Null()]),
      },
      { description: 'Provider display metadata.' },
    ),
    static_fields: t.Optional(
      t.Object(
        {},
        {
          description:
            'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
        },
      ),
    ),
    version: t.String({ description: 'Provider version.' }),
  },
  {
    example: {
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
    title: 'SourceProviderResponse',
    description: 'A source provider available for creating sources.',
  },
)

export const RequestTemplateHeadersArraySchema = t.Array(
  t.Object({
    key: t.String({ example: 'X-API-Key', description: 'The key of the header.' }),
    value: t.String({ example: '1234567890', description: 'The value of the header.' }),
  }),
  {
    example: [{ key: 'X-API-Key', value: '1234567890' }],
    title: 'RequestTemplateHeadersArray',
    description:
      'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
  },
)

export const PaginatedTranslationResponseSchema = t.Object(
  {
    entries: t.Array(TranslationSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedTranslationResponse',
    description:
      'A paginated list of Translation. Contains a list of entries and page information.',
  },
)

export const PaginatedBranchResponseSchema = t.Object(
  {
    entries: t.Array(BranchSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedBranchResponse',
    description: 'A paginated list of Branch. Contains a list of entries and page information.',
  },
)

export const SourceRehearseRequestSchema = t.Object(
  {
    payload: t.Object(
      {},
      {
        description:
          "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
      },
    ),
  },
  {
    example: {
      payload: {
        body: { event: 'order.created', order_id: 'ord_123' },
        headers: { 'content-type': 'application/json' },
      },
    },
    title: 'SourceRehearseRequest',
    description: 'Request body for rehearsing a source event.',
  },
)

export const PreferenceCenterRequestSchema = t.Object(
  {
    config: t.Object({}, { description: 'The preference center configuration document.' }),
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
    ),
  },
  {
    example: {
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
    title: 'PreferenceCenterRequest',
    description: 'A preference center configuration payload.',
  },
)

export const SourceRequestSchema = t.Object(
  {
    custom_image_url: t.Optional(
      t.Union([
        t.String({ description: 'An optional URL for a custom image representing the source.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the source.' }), t.Null()]),
    ),
    environment_settings: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            mappings: t.Optional(
              t.Array(
                t.Object(
                  {
                    action_parameters: t.Optional(
                      t.Union([
                        t.Object(
                          {},
                          { description: 'The action-specific parameters for the mapping.' },
                        ),
                        t.Null(),
                      ]),
                    ),
                    action_type: t.UnionEnum(
                      [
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
                      ],
                      {
                        description:
                          'The action that is performed when this mapping matches a source event.',
                        default: undefined,
                      },
                    ),
                    active: t.Optional(
                      t.Boolean({
                        description:
                          'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
                      }),
                    ),
                    event_type: t.String({
                      description: 'The decoded event type that triggers the action.',
                    }),
                    is_deleted: t.Optional(
                      t.Boolean({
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
            settings: t.Optional(
              t.Object(
                {
                  enforce_verification: t.Optional(t.Boolean()),
                  event_type_path: t.Optional(t.Union([t.String(), t.Null()])),
                  idempotency_key_path: t.Optional(t.Union([t.String(), t.Null()])),
                  preprocess_script: t.Optional(t.Union([SourcePreprocessScriptSchema, t.Null()])),
                  timestamp_path: t.Optional(t.Union([t.String(), t.Null()])),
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
    name: t.String({ description: 'The human-readable name of the source.' }),
    preconfigured_provider: t.Optional(
      t.String({
        description:
          'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
      }),
    ),
  },
  {
    example: {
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
    title: 'SourceRequest',
    description:
      'A source request for setting a source and its environment-specific configuration.',
  },
)

export const WrappedSourceRequestRequestSchema = t.Object(
  { source: SourceRequestSchema },
  {
    example: {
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
    title: 'WrappedSourceRequestRequest',
    description: 'Wraps the SourceRequest request under the source key.',
  },
)

export const WrappedAudienceRequestRequestSchema = t.Object(
  { audience: AudienceRequestSchema },
  {
    example: {
      audience: {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    },
    title: 'WrappedAudienceRequestRequest',
    description: 'Wraps the AudienceRequest request under the audience key.',
  },
)

export const BroadcastRunResponseSchema = t.Object(
  {
    broadcast_run_id: t.String({ format: 'uuid', description: 'The ID of the broadcast run.' }),
    request_id: t.String({ description: 'The ID of the run request.' }),
  },
  {
    additionalProperties: false,
    example: { broadcast_run_id: '123e4567-e89b-12d3-a456-426614174000', request_id: 'req_123' },
    title: 'BroadcastRunResponse',
    description: 'A response to a broadcast run request.',
  },
)

export const GuideActivationParamsSchema = t.Union(
  [
    t.Object(
      {
        status: t.Boolean({
          example: true,
          description: 'Whether to activate or deactivate the guide.',
        }),
      },
      {
        example: { status: true },
        title: 'GuideBooleanActivationParams',
        description: 'A request to activate or deactivate a guide.',
      },
    ),
    t.Object(
      {
        from: t.Optional(
          t.Date({
            example: '2024-03-20T10:00:00Z',
            description:
              'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
          }),
        ),
        until: t.Optional(
          t.Date({
            example: '2024-03-21T10:00:00Z',
            description:
              'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
          }),
        ),
      },
      {
        example: { from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' },
        title: 'GuideScheduledActivationParams',
        description:
          'A request to schedule the activation of a guide. At least one of from or until must be provided.',
      },
    ),
  ],
  {
    example: { active: true },
    title: 'GuideActivationParams',
    description: 'A request to activate or schedule the activation of a guide.',
  },
)

export const PromoteGroupSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([
        t.Object(
          { email: t.Optional(t.String()), name: t.Optional(t.Union([t.String(), t.Null()])) },
          { description: 'The user who performed the promote.' },
        ),
        t.Null(),
      ]),
    ),
    commit_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of commits copied into the destination environment.',
    }),
    created_at: t.Date({ description: 'The timestamp of when the promote happened.' }),
    id: t.String({ format: 'uuid', description: 'The unique identifier for the promote group.' }),
    source: t.String({
      description: 'The slug of the environment or branch the commits were promoted from.',
    }),
    source_type: t.UnionEnum(['environment', 'branch'], {
      description: 'Whether the source is an environment or a branch.',
      default: undefined,
    }),
    to_environment: t.String({
      description: 'The slug of the environment the commits were promoted to.',
    }),
  },
  {
    example: {
      actor: { email: 'john.doe@example.com', name: 'John Doe' },
      commit_count: 3,
      created_at: '2021-01-01T00:00:00Z',
      id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
      source: 'development',
      source_type: 'environment',
      to_environment: 'production',
    },
    title: 'PromoteGroup',
    description:
      "A summary of a promote. Every commit copied into the destination environment by the same promote shares the group's ID, which you can use to list them with the `promote_group_id` filter on the list commits endpoint.",
  },
)

export const PreviewPartialRequestSchema = t.Object(
  {
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
        },
      ),
    ),
    layout: t.Optional(
      t.Union([
        t.Object(
          {
            key: t.Optional(
              t.Union([
                t.String({ description: 'The key of an existing email layout to use.' }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
          },
        ),
        t.Null(),
      ]),
    ),
    partial: PartialRequestSchema,
  },
  {
    example: {
      data: { name: 'Jane' },
      partial: { content: '<p>Hello, {{ name }}!</p>', name: 'My Partial', type: 'html' },
    },
    title: 'PreviewPartialRequest',
    description:
      'A request to preview a partial, without requiring a partial to be persisted within Knock.',
  },
)

export const WorkflowRequestSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
      }),
    ),
    conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    exit_criteria: t.Optional(ExitCriteriaSchema),
    name: t.String({
      description: 'A name for the workflow. Must be at maximum 255 characters in length.',
    }),
    settings: t.Optional(
      t.Object(
        {
          is_commercial: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether the workflow is commercial. Defaults to false.',
            }),
          ),
          override_preferences: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            }),
          ),
        },
        { description: 'A map of workflow settings.' },
      ),
    ),
    steps: t.Array(WorkflowStepSchema, {
      description: 'A list of workflow step objects in the workflow.',
    }),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    trigger_data_json_schema: t.Optional(
      t.Object(
        {},
        {
          description:
            "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        },
      ),
    ),
    trigger_events: t.Optional(
      t.Array(WorkflowTriggerEventsSchema, {
        description:
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
      }),
    ),
    trigger_frequency: t.Optional(
      t.UnionEnum(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant'], {
        example: 'every_trigger',
        description:
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
    title: 'WorkflowRequest',
    description: 'A workflow request for upserting a workflow.',
  },
)

export const WrappedWorkflowRequestRequestSchema = t.Object(
  { workflow: WorkflowRequestSchema },
  {
    example: {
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
    title: 'WrappedWorkflowRequestRequest',
    description: 'Wraps the WorkflowRequest request under the workflow key.',
  },
)

export const ArchiveReusableRequestResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveReusableRequestResponse',
    description: 'The response from archiving a reusable request.',
  },
)

export const TagRequestSchema = t.Object(
  {
    color: t.Optional(
      t.Union([
        t.String({ description: 'An optional hex color for the tag (e.g. #3B82F6).' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the tag.' }), t.Null()]),
    ),
  },
  {
    example: { color: '#3B82F6', description: 'Billing-related workflows' },
    title: 'TagRequest',
    description:
      'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
  },
)

export const SourceLogActionSchema = t.Object(
  {
    action_parameters: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'The configured mapping parameters used to derive the action payload.' },
        ),
        t.Null(),
      ]),
    ),
    action_payload: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description: 'The parsed values generated from the mapping parameters for this action.',
          },
        ),
        t.Null(),
      ]),
    ),
    action_result: t.Optional(
      t.Union([t.Object({}, { description: 'The result returned by the action.' }), t.Null()]),
    ),
    action_status: t.Optional(
      t.Union([t.String({ description: 'The status of the action.' }), t.Null()]),
    ),
    action_type: t.Optional(t.String({ description: 'The type of action that was executed.' })),
    id: t.String({ description: 'The action log ID.' }),
    inserted_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the action log was created.' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
      action_result: { id: 'e8b3383f-78a0-5ddc-9c48-f93d115f06cd' },
      action_status: 'success',
      action_type: 'workflows_trigger',
      id: 'action_log_123',
      inserted_at: '2024-01-15T12:00:01Z',
    },
    title: 'SourceLogAction',
    description: 'An action executed after receiving a source event.',
  },
)

export const SourceLogSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(SourceLogActionSchema, {
        description:
          'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
          },
        ),
        t.Null(),
      ]),
    ),
    event: t.String({ description: 'The decoded source event name.' }),
    id: t.String({ description: 'The source log ID.' }),
    inserted_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the source log was created.' }),
        t.Null(),
      ]),
    ),
    preprocess_output: t.Optional(
      t.Union([
        t.Object({}, { description: 'The output returned by the preprocess script.' }),
        t.Null(),
      ]),
    ),
    source: t.Optional(
      t.Union([
        t.String({
          description:
            'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
        }),
        t.Null(),
      ]),
    ),
    verification_status: t.Optional(
      t.Union([
        t.String({ description: 'The verification status for the received event.' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      data: { invoice_id: 'inv_123' },
      event: 'invoice.created',
      id: 'log_123',
      inserted_at: '2024-01-15T12:00:00Z',
      preprocess_output: null,
      source: null,
      verification_status: 'enforced:verified',
    },
    title: 'SourceLog',
    description: 'A log entry for an event received by a source.',
  },
)

export const WrappedWarehouseSyncResponseSchema = t.Object(
  { warehouse_sync: WarehouseSyncSchema },
  {
    example: {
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
    title: 'WrappedWarehouseSyncResponse',
    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
  },
)

export const ArchiveAssetResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveAssetResponse',
    description: 'The response from archiving an asset.',
  },
)

export const HeadlessAccountClaimRequestSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description:
        'The email of the person who will own the account. Only they can finish the claim.',
    }),
  },
  {
    example: { email: 'founder@example.com' },
    title: 'HeadlessAccountClaimRequest',
    description: 'The person an agent wants to hand a headless account to.',
  },
)

export const AssetCreateRequestSchema = t.Object(
  {
    filename: t.String({ description: 'The display name for this asset.' }),
    key: t.String({
      description: 'The storage key from the upload request. The file must already be uploaded.',
    }),
  },
  {
    example: {
      filename: 'logo.png',
      key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png',
    },
    title: 'AssetCreateRequest',
    description: 'Records a library asset for a key returned by an upload request.',
  },
)

export const RequestTemplateQueryParamsArraySchema = t.Array(
  t.Object({
    key: t.String({ example: 'key', description: 'The key of the query param.' }),
    value: t.String({ example: 'value', description: 'The value of the query param.' }),
  }),
  {
    example: [{ key: 'key', value: 'value' }],
    title: 'RequestTemplateQueryParamsArray',
    description:
      'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
  },
)

export const SourceStatusResponseSchema = t.Object(
  {
    events_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of source events received in the last 30 days.',
    }),
    last_event_received: t.Union([
      t.String({ description: 'The timestamp of the most recently received source event.' }),
      t.Null(),
    ]),
    mappings_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of event action mappings for the source environment.',
    }),
    mappings_requiring_commit: t.Array(
      t.Object({
        action_type: t.Literal('workflows_trigger', {
          description: 'The action that is performed when this mapping matches a source event.',
        }),
        active: t.Boolean({
          description:
            'Whether the mapping is active. Inactive mappings are skipped during execution.',
        }),
        event_type: t.String({ description: 'The decoded event type that triggers the action.' }),
        is_deleted: t.Boolean({ description: 'Whether the mapping is pending deletion.' }),
        resource_key: t.String({
          description: 'The key of the workflow resource referenced by the mapping.',
        }),
        status: t.UnionEnum(['deleted', 'updated'], {
          description: 'Whether the mapping is pending deletion or update.',
          default: undefined,
        }),
      }),
      {
        description:
          'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
      },
    ),
  },
  {
    example: {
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
    title: 'SourceStatusResponse',
    description: 'Status information for a source in an environment.',
  },
)

export const WrappedFeedbackResponseSchema = t.Object(
  { feedback: FeedbackSchema },
  {
    example: {
      feedback: { created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' },
    },
    title: 'WrappedFeedbackResponse',
    description: 'Wraps the Feedback response under the `feedback` key.',
  },
)

export const PreferenceCategorySchema = t.Object(
  {
    archived_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the preference category was archived.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({
      description: 'The timestamp of when the preference category was created.',
    }),
    name: t.String({ description: 'The unique name of the preference category within a project.' }),
    updated_at: t.Date({
      description: 'The timestamp of when the preference category was last updated.',
    }),
  },
  {
    example: {
      created_at: '2021-01-01T00:00:00Z',
      name: 'billing',
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'PreferenceCategory',
    description: "A named preference category in a project's catalog.",
  },
)

export const CommitAuthorSchema = t.Object(
  {
    email: t.String({ description: 'The email address of the commit author.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'The name of the commit author.' }), t.Null()]),
    ),
  },
  {
    example: { email: 'john.doe@example.com', name: 'John Doe' },
    title: 'CommitAuthor',
    description: 'The author of the commit.',
  },
)

export const WrappedWebhookResponseSchema = t.Object(
  { webhook: WebhookSchema },
  {
    example: {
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
    title: 'WrappedWebhookResponse',
    description: 'Wraps the Webhook response under the `webhook` key.',
  },
)

export const RunWorkflowRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema, t.Unknown()], {
        description: 'The actor to reference in the the workflow run.',
      }),
    ),
    cancellation_key: t.Optional(
      t.Union([t.String({ description: 'A key to cancel the workflow run.' }), t.Null()]),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        },
      ),
    ),
    recipients: t.Array(t.Union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]), {
      description:
        'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
    }),
    step_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        }),
        t.Null(),
      ]),
    ),
    tenant: t.Optional(
      t.String({
        description: 'The tenant to associate the workflow run with. Must not contain whitespace.',
      }),
    ),
  },
  {
    example: {
      data: { park_id: 1 },
      recipients: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
    },
    title: 'RunWorkflowRequest',
    description: 'A request to run (test) a workflow.',
  },
)

export const ListGoalAttachmentsResponseSchema = t.Object(
  {
    attachments: t.Array(GoalResourceAttachmentSchema, {
      description: "The goal's attachments in the environment.",
    }),
  },
  {
    example: {
      attachments: [
        {
          attribution_window_days: 7,
          goal_key: 'trial-conversion',
          resource_key: 'trial-onboarding',
          resource_type: 'workflow',
        },
      ],
    },
    title: 'ListGoalAttachmentsResponse',
    description: "The goal's attachments in the environment.",
  },
)

export const ReusableRequestRequestSchema = t.Object(
  {
    conditions: t.Optional(
      t.Union([
        t.Union([ConditionGroupSchema, t.Unknown()], {
          description: 'Conditions that must be met before the request runs.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ description: 'An internal note about the reusable request.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([t.String({ description: 'A name for the reusable request.' }), t.Null()]),
    ),
    settings: ReusableRequestSettingsSchema,
    type: t.Literal('http_fetch', {
      example: 'http_fetch',
      description: 'The reusable request type. Only http_fetch is supported.',
    }),
  },
  {
    example: {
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
    title: 'ReusableRequestRequest',
    description:
      'A reusable request object with attributes to update or create a reusable request.',
  },
)

export const MessageTypeSchema = t.Object(
  {
    archived_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the message type was deleted.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'The timestamp of when the message type was created.' }),
    deleted_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the message type was deleted.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    environment: t.String({ description: 'The environment of the message type.' }),
    icon_name: t.Optional(t.String({ description: 'The icon name of the message type.' })),
    key: t.String({
      description:
        'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the message type. Must be at maximum 255 characters in length.',
    }),
    owner: t.UnionEnum(['system', 'user'], {
      description: 'The owner of the message type.',
      default: undefined,
    }),
    preview: t.String({ description: 'An HTML/liquid template for the message type preview.' }),
    semver: t.String({
      example: '1.0.0',
      description: 'The semantic version of the message type.',
    }),
    sha: t.String({ description: 'The SHA hash of the message type.' }),
    updated_at: t.Date({ description: 'The timestamp of when the message type was last updated.' }),
    valid: t.Boolean({ description: 'Whether the message type is valid.' }),
    variants: t.Array(MessageTypeVariantSchema, {
      description: 'The variants of the message type.',
    }),
  },
  {
    example: {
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
    title: 'MessageType',
    description:
      'A message type is a schema for a message that maps to a UI component or element within your application.',
  },
)

export const FeedbackRequestSchema = t.Object(
  {
    context: t.Optional(
      t.Union([
        t.Object(
          {
            actual: t.Optional(
              t.Union([
                t.String({ description: 'What happened, including any error text.' }),
                t.Null(),
              ]),
            ),
            expected: t.Optional(
              t.Union([t.String({ description: 'What you expected to happen.' }), t.Null()]),
            ),
            impact: t.Optional(
              t.Union([
                t.String({ description: 'The time spent, retries, or workarounds used.' }),
                t.Null(),
              ]),
            ),
            model: t.Optional(
              t.Union([
                t.String({ description: 'The name of the model used for the task.' }),
                t.Null(),
              ]),
            ),
            product: t.Optional(
              t.Union([
                t.String({
                  description: 'The Knock product involved, such as workflows or guides.',
                }),
                t.Null(),
              ]),
            ),
            task: t.Optional(
              t.Union([t.String({ description: 'What you were trying to do.' }), t.Null()]),
            ),
            tool: t.Optional(
              t.Union([
                t.String({ description: 'The tool, command, or endpoint affected.' }),
                t.Null(),
              ]),
            ),
            type: t.Optional(
              t.Union([
                t.String({ description: 'A category such as bug, friction, or feature.' }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
          },
        ),
        t.Null(),
      ]),
    ),
    message: t.String({
      maxLength: 10000,
      description: 'Your feedback. Must contain non-whitespace text.',
    }),
  },
  {
    example: {
      context: {
        expected: 'An error that identifies the missing variable.',
        model: 'claude-opus-5-5',
        tool: 'upsertWorkflow',
        type: 'friction',
      },
      message: 'Please name the missing variable in workflow validation errors.',
    },
    title: 'FeedbackRequest',
    description:
      'Feedback about Knock. Do not include credentials, secrets, personally identifiable information, or full conversations.',
  },
)

export const BillingCreditBlockSchema = t.Object(
  {
    currency: t.String({
      description: 'The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.',
    }),
    effective_at: t.Union([t.Date({ description: 'When the block becomes effective.' }), t.Null()]),
    expires_at: t.Union([t.Date({ description: 'When the block expires.' }), t.Null()]),
    id: t.String({ description: 'The Orb credit block id.' }),
    name: t.String({ description: 'The display name for the credit currency.' }),
    quantity: t.Number({ description: "The block's original allocation." }),
    remaining: t.Number({ description: "The block's remaining balance." }),
    status: t.UnionEnum(['active', 'depleted', 'scheduled'], {
      description:
        'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
      default: undefined,
    }),
  },
  {
    example: {
      currency: 'mnr_credits',
      effective_at: '2026-01-01T00:00:00.000000Z',
      expires_at: '2027-01-01T00:00:00.000000Z',
      id: 'crb_year1',
      name: 'Monthly notified recipients',
      quantity: 10800000,
      remaining: 6760000,
      status: 'active',
    },
    title: 'BillingCreditBlock',
    description: 'An unexpired Orb credit block, including scheduled and depleted allotments.',
  },
)

export const BillingUsageRecordSchema = t.Object(
  {
    amount: t.String({
      description: 'The billed dollar amount for this metric after credits and adjustments.',
    }),
    credits_applied: t.Integer({
      maximum: 9007199254740991,
      description: 'Prepaid credits applied to this metric during the current service period.',
    }),
    metric_id: t.String({ description: 'The Orb billable metric id.' }),
    name: t.String({ description: 'The Orb billable metric name.' }),
    pricing_currency: t.Union([
      t.String({
        description:
          'The Orb price currency for this line item, used to correlate usage with credit blocks.',
      }),
      t.Null(),
    ]),
    quantity: t.Integer({
      maximum: 9007199254740991,
      description:
        'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
    }),
    quantity_type: t.UnionEnum(['usage', 'credits'], {
      description:
        'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
      default: undefined,
    }),
  },
  {
    example: {
      amount: '90.00',
      credits_applied: 0,
      metric_id: '5LrfGRz9En96R9Hg',
      name: 'Messages Sent',
      pricing_currency: 'USD',
      quantity: 12500,
      quantity_type: 'usage',
    },
    title: 'BillingUsageRecord',
    description: 'Usage for a single Orb billable metric on the current draft invoice.',
  },
)

export const BillingSummarySchema = t.Object(
  {
    amount_due: t.String({
      description: 'The amount due on the draft invoice, as a decimal string.',
    }),
    credits: t.Array(BillingCreditBlockSchema, {
      description:
        'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
    }),
    currency: t.Union([
      t.String({ description: 'The invoice currency code, such as USD.' }),
      t.Null(),
    ]),
    invoice_id: t.Union([
      t.String({ description: 'The Orb draft invoice id, if present.' }),
      t.Null(),
    ]),
    period_end: t.Union([
      t.Date({
        description: 'The end of the current usage period, hoisted from the first usage line item.',
      }),
      t.Null(),
    ]),
    period_start: t.Union([
      t.Date({
        description:
          'The start of the current usage period, hoisted from the first usage line item.',
      }),
      t.Null(),
    ]),
    plan: t.Object(
      {
        display_name: t.String({ description: 'The human-readable plan name.' }),
        id: t.String({ description: 'The unique identifier of the plan.' }),
        type: t.UnionEnum(['free', 'starter', 'growth', 'enterprise'], {
          description: 'The plan type.',
          default: undefined,
        }),
      },
      { description: 'The Knock plan currently assigned to the account.' },
    ),
    target_date: t.Date({ description: 'The date the draft invoice is scheduled to be issued.' }),
    usage: t.Array(BillingUsageRecordSchema, {
      description: 'Per-metric usage line items from the draft invoice.',
    }),
  },
  {
    example: {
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
    title: 'BillingSummary',
    description:
      'A snapshot of the current draft Orb invoice for the account, including plan, per-metric usage, and remaining credit blocks.',
  },
)

export const PreviewTemplateResponseSchema = t.Object(
  {
    content_type: t.UnionEnum(['email', 'in_app_feed', 'push', 'chat', 'sms'], {
      description: 'The content type of the preview.',
      default: undefined,
    }),
    errors: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              field: t.Optional(
                t.Union([
                  t.String({
                    description: 'The template field that caused the error, if available.',
                  }),
                  t.Null(),
                ]),
              ),
              line: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The line number where the error occurred, if available.',
                  }),
                  t.Null(),
                ]),
              ),
              message: t.String({ description: 'A human-readable description of the error.' }),
            },
            {
              example: {
                field: 'html_content',
                line: 1,
                message: 'Reason: expected end of string, line: 1',
              },
              description: 'A rendering error with optional location information.',
            },
          ),
          {
            description:
              'A list of errors encountered during rendering. Present when result is "error".',
          },
        ),
        t.Null(),
      ]),
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'The result of the preview.',
      default: undefined,
    }),
    template: t.Optional(
      t.Union(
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
    example: {
      content_type: 'email',
      result: 'success',
      template: {
        html_body: '<p>Welcome to Acme!</p>',
        subject: 'Hello John',
        text_body: 'Welcome to Acme!',
      },
    },
    title: 'PreviewTemplateResponse',
    description: 'A response to a template preview request.',
  },
)

export const SourceLogsResponseSchema = t.Object(
  {
    entries: t.Array(SourceLogSchema, {
      description: 'The source logs for the requested source and environment.',
    }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'SourceLogsResponse',
    description:
      'A paginated list of source logs. Include `actions` in the `include` query parameter to return action details for each log.',
  },
)

export const SourceRehearseResponseSchema = t.Object(
  {
    action_logs_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of action logs produced by the rehearsal.',
    }),
    errors: t.Optional(
      t.Union([
        t.Array(t.Object({ field: t.String(), message: t.String() }), {
          description: 'Errors returned while rehearsing the source event.',
        }),
        t.Null(),
      ]),
    ),
    failed_action_logs_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of failed action logs produced by the rehearsal.',
    }),
    log_id: t.Union([
      t.String({ description: 'The ID of the source event log created by the rehearsal.' }),
      t.Null(),
    ]),
    status: t.UnionEnum(['ok', 'error'], {
      description: 'Whether the rehearsal completed without action errors.',
      default: undefined,
    }),
    successful_action_logs_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of successful action logs produced by the rehearsal.',
    }),
  },
  {
    example: {
      action_logs_count: 1,
      errors: null,
      failed_action_logs_count: 0,
      log_id: 'log_123',
      status: 'ok',
      successful_action_logs_count: 1,
    },
    title: 'SourceRehearseResponse',
    description: 'The result of a simulated source event rehearsal.',
  },
)

export const GuideBooleanActivationParamsSchema = t.Object(
  {
    status: t.Boolean({
      example: true,
      description: 'Whether to activate or deactivate the guide.',
    }),
  },
  {
    example: { status: true },
    title: 'GuideBooleanActivationParams',
    description: 'A request to activate or deactivate a guide.',
  },
)

export const ChannelGroupSchema = t.Object(
  {
    archived_at: t.Optional(
      t.Union([
        t.Date({
          description: 'The timestamp of when the channel group was archived (soft deleted).',
        }),
        t.Null(),
      ]),
    ),
    channel_rules: t.Array(ChannelGroupRuleSchema, {
      description: 'Rules for determining which channels should be used.',
    }),
    channel_type: t.UnionEnum(
      ['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'],
      { description: 'The type of channels contained in this group.', default: undefined },
    ),
    created_at: t.Date({ description: 'The timestamp of when the channel group was created.' }),
    key: t.String({ description: 'Unique identifier for the channel group within a project.' }),
    name: t.String({ description: 'The human-readable name of the channel group.' }),
    operator: t.UnionEnum(['any', 'all'], {
      description:
        "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
      default: undefined,
    }),
    source: t.UnionEnum(['system', 'user'], {
      description: 'Whether this channel group was created by the system or a user.',
      default: undefined,
    }),
    updated_at: t.Date({
      description: 'The timestamp of when the channel group was last updated.',
    }),
    visible_in: t.Optional(
      t.Array(t.UnionEnum(['workflow', 'broadcast'], { default: undefined }), {
        description:
          'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
      }),
    ),
  },
  {
    example: {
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
    title: 'ChannelGroup',
    description: 'A group of channels with rules for when they are applicable.',
  },
)

export const WrappedChannelGroupResponseSchema = t.Object(
  { channel_group: ChannelGroupSchema },
  {
    example: {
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
    title: 'WrappedChannelGroupResponse',
    description: 'Wraps the ChannelGroup response under the `channel_group` key.',
  },
)

export const PaginatedWarehouseSyncResponseSchema = t.Object(
  {
    entries: t.Array(WarehouseSyncSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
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
    title: 'PaginatedWarehouseSyncResponse',
    description:
      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
  },
)

export const WrappedGoalResourceAttachmentResponseSchema = t.Object(
  { attachment: GoalResourceAttachmentSchema },
  {
    example: {
      attachment: {
        attribution_window_days: 7,
        goal_key: 'trial-conversion',
        resource_key: 'trial-onboarding',
        resource_type: 'workflow',
      },
    },
    title: 'WrappedGoalResourceAttachmentResponse',
    description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
  },
)

export const WrappedEmailLayoutResponseSchema = t.Object(
  { email_layout: EmailLayoutSchema },
  {
    example: {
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
    title: 'WrappedEmailLayoutResponse',
    description: 'Wraps the EmailLayout response under the `email_layout` key.',
  },
)

export const UpdateEnvironmentRequestSchema = t.Object(
  {
    hide_pii_data: t.Optional(
      t.Boolean({
        description:
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      }),
    ),
    label_color: t.Optional(
      t.String({
        description: 'A 3- or 6-digit hex color code for the environment label in the dashboard.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 255,
        description:
          "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
      }),
    ),
  },
  {
    example: { hide_pii_data: true, label_color: '#6678D6', name: 'QA' },
    title: 'UpdateEnvironmentRequest',
    description:
      'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
  },
)

export const SourceEventSchema = t.Object(
  {
    event: t.String({ description: 'The decoded event name.' }),
    last_received_at: t.Union([
      t.Date({ description: 'The timestamp of when this event was last received.' }),
      t.Null(),
    ]),
  },
  {
    example: { event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' },
    title: 'SourceEvent',
    description: 'A known unique event received by a source.',
  },
)

export const SourceEventsResponseSchema = t.Object(
  {
    entries: t.Array(SourceEventSchema, {
      description: 'The known unique events for the requested source and environment.',
    }),
  },
  {
    example: { entries: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] },
    title: 'SourceEventsResponse',
    description: 'A list of known unique source events.',
  },
)

export const WrappedPartialRequestRequestSchema = t.Object(
  { partial: PartialRequestSchema },
  {
    example: {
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
    title: 'WrappedPartialRequestRequest',
    description: 'Wraps the PartialRequest request under the partial key.',
  },
)

export const WrappedGoalResponseSchema = t.Object(
  { goal: GoalSchema },
  {
    example: {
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
    },
    title: 'WrappedGoalResponse',
    description: 'Wraps the Goal response under the `goal` key.',
  },
)

export const HeadlessAccountSchema = t.Object(
  {
    expires_at: t.Date({
      description:
        'When the account and its token are deleted unless a person claims the account first.',
    }),
    status: t.Literal('provisioning', {
      description: 'The account is still being set up. Poll the status endpoint.',
    }),
    token: t.String({
      description:
        'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
    }),
  },
  {
    example: {
      expires_at: '2026-10-29T12:00:00.000Z',
      status: 'provisioning',
      token: 'knock_st_1234567890',
    },
    title: 'HeadlessAccount',
    description:
      'A headless account an agent created, with the service token the agent uses to work in it.',
  },
)

export const ArchiveWorkflowResponseSchema = t.Object(
  {
    result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    workflow: WorkflowSchema,
  },
  {
    example: {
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
    title: 'ArchiveWorkflowResponse',
    description: 'The response from archiving a workflow.',
  },
)

export const ObjectRecipientReferenceSchema = t.Object(
  {
    collection: t.String({ description: 'The collection of the object.' }),
    id: t.String({ description: 'The ID of the object.' }),
  },
  {
    example: { collection: 'projects', id: 'project_1' },
    title: 'ObjectRecipientReference',
    description: 'An object reference.',
  },
)

export const EnvironmentDefaultsSchema = t.Object(
  {
    created_at: t.Union([
      t.Date({
        description:
          'The timestamp of when the defaults were first set. Null when no defaults have been set.',
      }),
      t.Null(),
    ]),
    preference_set: EnvironmentDefaultsPreferenceSetSchema,
    updated_at: t.Union([
      t.Date({
        description:
          'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'EnvironmentDefaults',
    description: 'The default settings for an environment.',
  },
)

export const PreviewTemplateRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, t.Unknown()], {
        description: 'The actor to reference in the preview.',
      }),
    ),
    channel_type: t.UnionEnum(['email', 'sms', 'push', 'chat', 'in_app_feed'], {
      description: 'The channel type of the template to preview.',
      default: undefined,
    }),
    data: t.Optional(
      t.Object({}, { description: 'The data to pass to the template for rendering.' }),
    ),
    layout: t.Optional(
      t.Union([
        t.Object(
          {
            html_content: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
                }),
                t.Null(),
              ]),
            ),
            key: t.Optional(
              t.Union([
                t.String({ description: 'The key of an existing email layout to use.' }),
                t.Null(),
              ]),
            ),
            text_content: t.Optional(
              t.Union([t.String({ description: 'Inline text content for the layout.' }), t.Null()]),
            ),
          },
          {
            description:
              'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
          },
        ),
        t.Null(),
      ]),
    ),
    recipient: RecipientReferenceSchema,
    template: t.Union(
      [
        EmailTemplateSchema,
        SmsTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        InAppFeedTemplateSchema,
      ],
      { description: 'The template content to preview. Structure depends on channel_type.' },
    ),
    tenant: t.Optional(
      t.Union([
        t.String({
          description: 'The tenant to associate with the preview. Must not contain whitespace.',
        }),
        t.Null(),
      ]),
    ),
    workflow: t.Optional(
      t.Union([
        t.Object(
          {
            categories: t.Optional(
              t.Union([t.Array(t.String(), { description: 'Workflow categories.' }), t.Null()]),
            ),
            commercial: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether the workflow is marked as commercial messaging.',
                }),
                t.Null(),
              ]),
            ),
            key: t.String({ description: 'The workflow key.' }),
            override_preferences: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      channel_type: 'email',
      data: { order_id: 123 },
      recipient: 'user_123',
      template: {
        html_body: '<p>Welcome!</p>',
        settings: { layout_key: 'default' },
        subject: 'Hello {{ recipient.name }}',
      },
    },
    title: 'PreviewTemplateRequest',
    description:
      'A request to preview a template, without requiring a template to be persisted within Knock.',
  },
)

export const UserRecipientReferenceSchema = t.String({
  example: 'user_1',
  title: 'UserRecipientReference',
  description: 'A user ID.',
})

export const ArchiveGuideResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveGuideResponse',
    description: 'The response from archiving a guide.',
  },
)

export const BroadcastRunRequestSchema = t.Object(
  {
    recipient: t.Object(
      { id: t.String({ description: 'The ID of the user.' }) },
      { additionalProperties: false, description: 'The user to run the broadcast for.' },
    ),
    settings: t.Optional(
      t.Object(
        {
          sandbox_mode: t.Optional(
            t.Boolean({
              description:
                "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
            }),
          ),
          skip_delay: t.Optional(
            t.Boolean({ description: 'Whether to skip delay steps during the run.' }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Settings that control how the broadcast run executes.',
        },
      ),
    ),
    step_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        }),
        t.Null(),
      ]),
    ),
    tenant: t.Optional(
      t.Union([
        t.String({
          description:
            'The tenant to associate the broadcast run with. Must not contain whitespace.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      recipient: { id: 'user_1' },
      settings: { sandbox_mode: true, skip_delay: true },
      tenant: 'tenant_1',
    },
    title: 'BroadcastRunRequest',
    description: 'A request to run a broadcast for a recipient.',
  },
)

export const GoalRequestSchema = t.Object(
  {
    condition: GoalConditionSchema,
    description: t.Optional(
      t.Union([
        t.String({
          description: 'An optional description for the goal. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      description:
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
  },
  {
    example: {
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
    title: 'GoalRequest',
    description: 'A goal payload for upsert or validate.',
  },
)

export const WrappedGoalRequestRequestSchema = t.Object(
  { goal: GoalRequestSchema },
  {
    example: {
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
              conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
              operator: 'and',
            },
          ],
        },
        description: 'Tracks when a trial user converts to paid',
        name: 'Trial Conversion',
      },
    },
    title: 'WrappedGoalRequestRequest',
    description: 'Wraps the GoalRequest request under the goal key.',
  },
)

export const ArchiveGoalResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveGoalResponse',
    description: 'The response from archiving a goal.',
  },
)

export const PartialSchema = t.Object(
  {
    content: t.String({ description: 'The partial content.' }),
    description: t.Optional(
      t.String({
        description:
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
      }),
    ),
    environment: t.Optional(
      t.String({ description: 'The slug of the environment in which the partial exists.' }),
    ),
    icon_name: t.Optional(
      t.String({ description: 'The name of the icon to be used in the visual editor.' }),
    ),
    input_schema: t.Optional(
      t.Array(
        t.Union([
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
    inserted_at: t.Date({ description: 'The timestamp of when the partial was created.' }),
    key: t.String({
      description:
        'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the partial. Must be at maximum 255 characters in length.',
    }),
    type: t.UnionEnum(['html', 'text', 'json', 'markdown'], {
      description: "The partial type. One of 'html', 'json', 'markdown', 'text'.",
      default: undefined,
    }),
    updated_at: t.Date({ description: 'The timestamp of when the partial was last updated.' }),
    valid: t.Boolean({ description: 'Whether the partial and its content are in a valid state.' }),
    visual_block_enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
      }),
    ),
  },
  {
    example: {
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
    title: 'Partial',
    description: 'A partial is a reusable piece of content that can be used in a template.',
  },
)

export const WrappedPartialResponseSchema = t.Object(
  { partial: PartialSchema },
  {
    example: {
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
    title: 'WrappedPartialResponse',
    description: 'Wraps the Partial response under the `partial` key.',
  },
)

export const WrappedTagRequestRequestSchema = t.Object(
  { tag: TagRequestSchema },
  {
    example: { tag: { color: '#3B82F6', description: 'Billing-related workflows' } },
    title: 'WrappedTagRequestRequest',
    description: 'Wraps the TagRequest request under the tag key.',
  },
)

export const PreviewEmailLayoutResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              field: t.Optional(
                t.Union([
                  t.String({
                    description: 'The layout field that caused the error, if available.',
                  }),
                  t.Null(),
                ]),
              ),
              line: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The line number where the error occurred, if available.',
                  }),
                  t.Null(),
                ]),
              ),
              message: t.String({ description: 'A human-readable description of the error.' }),
            },
            { description: 'A rendering error with optional location information.' },
          ),
          {
            description:
              'A list of errors encountered during rendering. Present when result is "error".',
          },
        ),
        t.Null(),
      ]),
    ),
    layout: t.Optional(
      t.Union([
        t.Object(
          {
            html_body: t.Optional(
              t.Union([
                t.String({ description: 'The fully rendered HTML body of the email layout.' }),
                t.Null(),
              ]),
            ),
            text_body: t.Optional(
              t.Union([
                t.String({
                  description: 'The fully rendered plain text body of the email layout.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'The rendered email layout, ready to be previewed.' },
        ),
        t.Null(),
      ]),
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'The result of the preview.',
      default: undefined,
    }),
  },
  {
    example: {
      layout: {
        html_body: '<html><body>Hello John! Welcome to Acme!</body></html>',
        text_body: 'Hello John! Welcome to Acme!',
      },
      result: 'success',
    },
    title: 'PreviewEmailLayoutResponse',
    description: 'A response to an email layout preview request.',
  },
)

export const ArchivePartialResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchivePartialResponse',
    description: 'The response from archiving a partial.',
  },
)

export const AssetUploadSchema = t.Object(
  {
    content_length: t.Integer({
      maximum: 9007199254740991,
      description: 'The byte length the PUT must send as Content-Length.',
    }),
    expires_in: t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds until the upload URL expires.',
    }),
    filename: t.Optional(
      t.Union([
        t.String({ description: 'The filename from the request, when one was sent.' }),
        t.Null(),
      ]),
    ),
    key: t.String({ description: 'The storage key to send when creating the asset.' }),
    mime_type: t.String({ description: 'The MIME type the PUT must send as Content-Type.' }),
    upload_url: t.String({
      description:
        'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
    }),
  },
  {
    example: {
      content_length: 20480,
      expires_in: 300,
      filename: 'logo.png',
      key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png',
      mime_type: 'image/png',
      upload_url: 'https://account-assets.example/acc_123/proj_123/file.png?X-Amz-Signature=sig',
    },
    title: 'AssetUpload',
    description: 'A time-limited permission to upload an asset file directly to storage.',
  },
)

export const UpsertEnvironmentDefaultsRequestSchema = t.Object(
  { preference_set: EnvironmentDefaultsPreferenceSetSchema },
  {
    example: {
      preference_set: {
        categories: { marketing: false },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
    },
    title: 'UpsertEnvironmentDefaultsRequest',
    description:
      'A request to replace the default settings for an environment. Send `preference_set` as `null` to clear the defaults.',
  },
)

export const AuditLogLocationSchema = t.Union([
  t.Object(
    {
      city: t.Optional(t.Union([t.String({ description: 'The city.' }), t.Null()])),
      country_code: t.Optional(t.Union([t.String({ description: 'The country code.' }), t.Null()])),
      region_code: t.Optional(t.Union([t.String({ description: 'The region code.' }), t.Null()])),
    },
    {
      example: { city: 'New York', country_code: 'US', region_code: 'NY' },
      title: 'AuditLogLocation',
      description: 'The location derived from the request IP address.',
    },
  ),
  t.Null(),
])

export const WrappedWorkflowResponseSchema = t.Object(
  { workflow: WorkflowSchema },
  {
    example: {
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
    title: 'WrappedWorkflowResponse',
    description: 'Wraps the Workflow response under the `workflow` key.',
  },
)

export const PaginatedMessageTypeResponseSchema = t.Object(
  {
    entries: t.Array(MessageTypeSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedMessageTypeResponse',
    description:
      'A paginated list of MessageType. Contains a list of entries and page information.',
  },
)

export const HeadlessAccountChallengeSchema = t.Object(
  {
    algorithm: t.Literal('sha256', { description: 'The hash function to use.' }),
    challenge: t.String({ description: 'The challenge to hash. It can be used for one account.' }),
    difficulty: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'How many leading zero bits the hash must have.',
    }),
    expires_at: t.Date({ description: 'When the challenge stops being accepted.' }),
  },
  {
    example: {
      algorithm: 'sha256',
      challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
      difficulty: 20,
      expires_at: '2026-10-29T12:05:00.000Z',
    },
    title: 'HeadlessAccountChallenge',
    description:
      'A proof-of-work challenge. Find a nonce for which the SHA-256 hash of `<challenge>:<nonce>` starts with `difficulty` zero bits, then send both when creating the account. A difficulty of 0 means no proof of work is needed right now.',
  },
)

export const ExchangeForApiKeyResponseSchema = t.Object(
  {
    api_key: t.String({
      description: 'The API key exchanged from the service token, of the requested `type`.',
    }),
  },
  {
    example: { api_key: 'sk_1234567890' },
    title: 'ExchangeForApiKeyResponse',
    description: 'Returns an API key that can be used to make requests to the public API.',
  },
)

export const GuideScheduledActivationParamsSchema = t.Object(
  {
    from: t.Optional(
      t.Date({
        example: '2024-03-20T10:00:00Z',
        description:
          'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
      }),
    ),
    until: t.Optional(
      t.Date({
        example: '2024-03-21T10:00:00Z',
        description:
          'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
      }),
    ),
  },
  {
    example: { from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' },
    title: 'GuideScheduledActivationParams',
    description:
      'A request to schedule the activation of a guide. At least one of from or until must be provided.',
  },
)

export const PreviewWorkflowTemplateRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, t.Unknown()], {
        description: 'The actor to reference in the the workflow run.',
      }),
    ),
    data: t.Optional(
      t.Object({}, { description: 'The data to pass to the workflow template for rendering.' }),
    ),
    recipient: RecipientReferenceSchema,
    tenant: t.Optional(
      t.Union([
        t.String({
          description: 'The tenant to associate the workflow with. Must not contain whitespace.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { actor: 'dnedry', data: { park_id: 1 }, recipient: 'dnedry', tenant: 'acme-corp' },
    title: 'PreviewWorkflowTemplateRequest',
    description: 'A request to preview a workflow template.',
  },
)

export const TagsResponseSchema = t.Object(
  { entries: t.Array(TagSchema, { description: 'Tags, ordered by name.' }) },
  {
    example: {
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
    title: 'TagsResponse',
    description: "A list of tags in the project's catalog.",
  },
)

export const TranslationRequestSchema = t.Object(
  {
    content: t.String({
      description:
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
    }),
    format: t.UnionEnum(['json', 'po'], {
      example: 'json',
      description:
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      default: undefined,
    }),
  },
  {
    example: { content: '{"hello":"Hello, world!"}', format: 'json' },
    title: 'TranslationRequest',
    description:
      'A translation object with a content attribute used to update or create a translation.',
  },
)

export const WrappedTranslationRequestRequestSchema = t.Object(
  { translation: TranslationRequestSchema },
  {
    example: { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
    title: 'WrappedTranslationRequestRequest',
    description: 'Wraps the TranslationRequest request under the translation key.',
  },
)

export const PaginatedWorkflowResponseSchema = t.Object(
  {
    entries: t.Array(WorkflowSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
      page_info: { after: null, before: null, page_size: 25 },
    },
    title: 'PaginatedWorkflowResponse',
    description: 'A paginated list of Workflow. Contains a list of entries and page information.',
  },
)

export const MemberSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the member joined the account.' }),
    id: t.String({ format: 'uuid', description: 'The unique identifier of the member.' }),
    role: t.UnionEnum(
      ['owner', 'admin', 'member', 'production_only_member', 'billing', 'support'],
      { description: "The member's role in the account.", default: undefined },
    ),
    updated_at: t.Date({ description: 'The timestamp of when the member was last updated.' }),
    user: MemberUserSchema,
  },
  {
    example: {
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
    title: 'Member',
    description: 'A member of the account.',
  },
)

export const PaginatedMemberResponseSchema = t.Object(
  {
    entries: t.Array(MemberSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedMemberResponse',
    description: 'A paginated list of Member. Contains a list of entries and page information.',
  },
)

export const PaginatedAuditLogResponseSchema = t.Object(
  {
    entries: t.Array(AuditLogSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedAuditLogResponse',
    description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
  },
)

export const SourcesResponseSchema = t.Object(
  {
    entries: t.Array(
      t.Object(
        {
          custom_image_url: t.Optional(
            t.Union([t.String({ description: 'Custom image URL for the source.' }), t.Null()]),
          ),
          description: t.Optional(
            t.Union([t.String({ description: 'Source description.' }), t.Null()]),
          ),
          environment_settings: t.Optional(
            t.Union([
              t.Record(t.String(), SourceEnvironmentSettingsSchema, {
                description:
                  'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
              }),
              t.Null(),
            ]),
          ),
          key: t.String({ description: 'Source key.' }),
          name: t.String({ description: 'Source display name.' }),
        },
        { description: 'A source summary.' },
      ),
      { description: 'Sources.' },
    ),
  },
  {
    example: {
      entries: [
        {
          custom_image_url: null,
          description: 'Receives webhook events',
          key: 'webhook',
          name: 'Webhook',
        },
      ],
    },
    title: 'SourcesResponse',
    description: 'Sources connected to the project.',
  },
)

export const AuditLogResourceSchema = t.Object(
  {
    id: t.String({
      description: 'The stored id of the resource. External user and object ids are not UUIDs.',
    }),
    identifier: t.Optional(
      t.Union([
        t.String({
          example: 'welcome',
          description:
            'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(
      [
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
      ],
      { example: 'workflow', description: 'The type of the resource.', default: undefined },
    ),
  },
  {
    example: {
      id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
      identifier: 'welcome',
      type: 'workflow',
    },
    title: 'AuditLogResource',
    description:
      'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
  },
)

export const PaginatedWarehouseResponseSchema = t.Object(
  {
    entries: t.Array(WarehouseSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedWarehouseResponse',
    description: 'A paginated list of Warehouse. Contains a list of entries and page information.',
  },
)

export const HeadlessAccountStatusSchema = t.Object(
  {
    expires_at: t.Union([
      t.Date({
        description: 'When an unclaimed account is deleted, or null once it has been claimed.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['provisioning', 'unclaimed', 'claimed', 'expired'], {
      description:
        'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
      default: undefined,
    }),
    usage_limits: t.Object(
      {
        message_limit: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'How many messages the account can send.',
          }),
          t.Null(),
        ]),
        workflow_run_limit: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'How many workflow runs, one per recipient, the account can trigger.',
          }),
          t.Null(),
        ]),
      },
      {
        description:
          'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
      },
    ),
  },
  {
    example: {
      expires_at: '2026-10-29T12:00:00.000Z',
      status: 'unclaimed',
      usage_limits: { message_limit: 100, workflow_run_limit: 100 },
    },
    title: 'HeadlessAccountStatus',
    description: 'Where a headless account stands, from the point of view of the agent.',
  },
)

export const WrappedReusableRequestRequestRequestSchema = t.Object(
  { reusable_request: ReusableRequestRequestSchema },
  {
    example: {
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
    title: 'WrappedReusableRequestRequestRequest',
    description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
  },
)

export const RequestTemplateHeadersStringSchema = t.String({
  example: '{{ data.request_headers }}',
  title: 'RequestTemplateHeadersString',
  description: 'A template string that should resolve to a JSON object representing the headers.',
})

export const PreviewWorkflowTemplateResponseSchema = t.Object(
  {
    content_type: t.UnionEnum(['email', 'in_app_feed', 'push', 'chat', 'sms', 'http'], {
      description: 'The content type of the preview.',
      default: undefined,
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'The result of the preview.',
      default: undefined,
    }),
    template: t.Union(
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
    example: {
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
    title: 'PreviewWorkflowTemplateResponse',
    description: 'A response to a preview workflow template request.',
  },
)

export const WrappedPreferenceCategoryResponseSchema = t.Object(
  { preference_category: PreferenceCategorySchema },
  {
    example: {
      preference_category: {
        created_at: '2021-01-01T00:00:00Z',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
    title: 'WrappedPreferenceCategoryResponse',
    description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
  },
)

export const WrappedWarehouseSyncRequestRequestSchema = t.Object(
  { warehouse_sync: WarehouseSyncRequestSchema },
  {
    example: {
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
    title: 'WrappedWarehouseSyncRequestRequest',
    description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
  },
)

export const PaginatedChannelGroupResponseSchema = t.Object(
  {
    entries: t.Array(ChannelGroupSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedChannelGroupResponse',
    description:
      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
  },
)

export const WhoamiResponseSchema = t.Object(
  {
    account_features: t.Object(
      {
        batch_items_render_limit_allowed: t.Optional(
          t.Boolean({ description: 'Whether batch rendering limits can be configured.' }),
        ),
        custom_branding_allowed: t.Optional(
          t.Boolean({ description: 'Whether custom branding can be applied to notifications.' }),
        ),
        data_retention_days: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of days data is retained, null for unlimited retention.',
            }),
            t.Null(),
          ]),
        ),
        data_warehouse_extension_allowed: t.Optional(
          t.Boolean({
            description: 'Whether data warehouse integration extensions are available.',
          }),
        ),
        datadog_extension_allowed: t.Optional(
          t.Boolean({ description: 'Whether Datadog integration extension is available.' }),
        ),
        dsync_allowed: t.Optional(
          t.Boolean({ description: 'Whether directory sync functionality is available.' }),
        ),
        guides_monthly_notified_recipients_limit: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Monthly limit for guide notification recipients, null for unlimited.',
            }),
            t.Null(),
          ]),
        ),
        guides_per_tenant_scope_allowed: t.Optional(
          t.Boolean({ description: 'Whether per-tenant scope for guide messages is allowed.' }),
        ),
        heap_extension_allowed: t.Optional(
          t.Boolean({ description: 'Whether Heap integration extension is available.' }),
        ),
        knock_branding_required: t.Optional(
          t.Boolean({ description: 'Whether Knock branding is required to be displayed.' }),
        ),
        litmus_email_preview_allowed: t.Optional(
          t.Boolean({ description: 'Whether Litmus email preview integration is available.' }),
        ),
        message_sent_limit: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Monthly limit for messages sent, null for unlimited.',
            }),
            t.Null(),
          ]),
        ),
        new_relic_extension_allowed: t.Optional(
          t.Boolean({ description: 'Whether New Relic integration extension is available.' }),
        ),
        permission_groups_allowed: t.Optional(
          t.Boolean({ description: 'Whether custom permission groups can be created.' }),
        ),
        segment_extension_allowed: t.Optional(
          t.Boolean({ description: 'Whether Segment integration extension is available.' }),
        ),
        self_serve_allowed: t.Optional(
          t.Boolean({
            description: 'Whether self-service account management features are available.',
          }),
        ),
        sso_allowed: t.Optional(
          t.Boolean({ description: 'Whether single sign-on (SSO) is enabled for the account.' }),
        ),
        tenant_preferences_allowed: t.Optional(
          t.Boolean({ description: 'Whether tenant-level preferences are supported.' }),
        ),
        translations_allowed: t.Optional(
          t.Boolean({ description: 'Whether multi-language translations are supported.' }),
        ),
      },
      { description: 'Account plan features and limits.' },
    ),
    account_name: t.String({ description: 'The display name of the account.' }),
    account_slug: t.String({ description: 'The unique slug identifier for the account.' }),
    service_token_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the service token if authenticated via service token, null for OAuth contexts.',
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['service_token', 'oauth_context'], {
      description:
        'The type of authentication context - either a service token or OAuth user context.',
      default: undefined,
    }),
    user_email: t.Optional(
      t.Union([
        t.String({
          description:
            'The email of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        t.Null(),
      ]),
    ),
    user_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        t.Null(),
      ]),
    ),
    user_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the authenticated user if in OAuth context, null for service token contexts.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    title: 'WhoamiResponse',
    description: 'Information about the current calling scope.',
  },
)

export const WebhookRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the webhook should be active.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'An optional description of the webhook.' }), t.Null()]),
    ),
    event_types: t.Array(t.String(), {
      description:
        'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
    }),
    url: t.String({ description: 'The URL that the webhook will send events to.' }),
  },
  {
    example: {
      active: true,
      description: 'My webhook endpoint',
      event_types: ['message.sent', 'message.delivered'],
      url: 'https://example.com/webhooks',
    },
    title: 'WebhookRequest',
    description: 'The request body for creating or updating an outbound webhook.',
  },
)

export const WrappedWebhookRequestRequestSchema = t.Object(
  { webhook: WebhookRequestSchema },
  {
    example: {
      webhook: {
        active: true,
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        url: 'https://example.com/webhooks',
      },
    },
    title: 'WrappedWebhookRequestRequest',
    description: 'Wraps the WebhookRequest request under the webhook key.',
  },
)

export const WrappedMessageTypeResponseSchema = t.Object(
  { message_type: MessageTypeSchema },
  {
    example: {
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
    title: 'WrappedMessageTypeResponse',
    description: 'Wraps the MessageType response under the `message_type` key.',
  },
)

export const PreferenceCategoriesResponseSchema = t.Object(
  {
    entries: t.Array(PreferenceCategorySchema, {
      description: 'Preference categories, ordered by name.',
    }),
  },
  {
    example: {
      entries: [
        { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
      ],
    },
    title: 'PreferenceCategoriesResponse',
    description: "A list of preference categories in the project's catalog.",
  },
)

export const PaginatedItemSchemaResponseSchema = t.Object(
  {
    entries: t.Array(ItemSchemaSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedItemSchemaResponse',
    description: 'A paginated list of ItemSchema. Contains a list of entries and page information.',
  },
)

export const WrappedMessageTypeRequestRequestSchema = t.Object(
  { message_type: MessageTypeRequestSchema },
  {
    example: {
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
    title: 'WrappedMessageTypeRequestRequest',
    description: 'Wraps the MessageTypeRequest request under the message_type key.',
  },
)

export const GuideSchema = t.Object(
  {
    activation_url_patterns: t.Optional(
      t.Array(GuideActivationUrlPatternSchema, {
        description:
          'A list of activation url patterns that describe when the guide should be shown.',
      }),
    ),
    active: t.Boolean({ description: 'Whether the guide is active.', default: false }),
    archived_at: t.Optional(
      t.Union([t.Date({ description: 'The timestamp of when the guide was archived.' }), t.Null()]),
    ),
    channel_key: t.Optional(
      t.String({ description: 'The key of the channel in which the guide exists.' }),
    ),
    created_at: t.Date({ description: 'The timestamp of when the guide was created.' }),
    deleted_at: t.Optional(
      t.Union([t.Date({ description: 'The timestamp of when the guide was deleted.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        }),
        t.Null(),
      ]),
    ),
    environment: t.String({
      description: 'The slug of the environment in which the guide exists.',
    }),
    guide_audience_conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
      }),
    ),
    key: t.String({
      description:
        'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    }),
    name: t.String({
      description: 'A name for the guide. Must be at maximum 255 characters in length.',
    }),
    semver: t.Optional(t.String({ description: 'The semver of the guide.' })),
    sha: t.String({ description: 'The SHA hash of the guide.' }),
    steps: t.Optional(
      t.Array(GuideStepSchema, { description: 'A list of guide step objects in the guide.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Use tags to organize resources internally within your account. For example, by team or product area.',
      }),
    ),
    target_audience_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The key of the target audience for the guide. When not set, will default to targeting all users.',
        }),
        t.Null(),
      ]),
    ),
    target_property_conditions: t.Optional(
      t.Union([ConditionGroupSchema, t.Unknown()], {
        description:
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the guide. This is derived from the message type of the guide steps.',
      }),
    ),
    updated_at: t.Date({ description: 'The timestamp of when the guide was last updated.' }),
    valid: t.Optional(t.Boolean({ description: 'Whether the guide is valid.' })),
  },
  {
    example: {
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
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
      type: 'banner',
      updated_at: '2024-01-01T00:00:00Z',
      valid: true,
    },
    title: 'Guide',
    description:
      'A guide defines an in-app guide that can be displayed to users based on priority and other conditions.',
  },
)

export const PaginatedGuideResponseSchema = t.Object(
  {
    entries: t.Array(GuideSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedGuideResponse',
    description: 'A paginated list of Guide. Contains a list of entries and page information.',
  },
)

export const ArchiveAudienceResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveAudienceResponse',
    description: 'The response from archiving an audience.',
  },
)

export const HeadlessAccountClaimSchema = t.Object(
  {
    claim_url: t.String({
      description:
        'The dashboard link the person opens and signs in with the email given when the claim started.',
    }),
    expires_at: t.Date({ description: 'When the link and code stop working.' }),
    user_code: t.String({
      description:
        'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
    }),
  },
  {
    example: {
      claim_url: 'https://dashboard.knock.app/claim-account?token=eyJhbGciOi',
      expires_at: '2026-10-28T12:10:00.000Z',
      user_code: '042917',
    },
    title: 'HeadlessAccountClaim',
    description: 'A claim an agent started for a person, with the link and code to show them.',
  },
)

export const WrappedGuideResponseSchema = t.Object(
  { guide: GuideSchema },
  {
    example: {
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
    title: 'WrappedGuideResponse',
    description: 'Wraps the Guide response under the `guide` key.',
  },
)

export const EmailTemplateSettingsSchema = t.Object(
  {
    attachment_key: t.Optional(
      t.Union([
        t.String({
          example: 'attachments',
          description:
            "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
        }),
        t.Null(),
      ]),
    ),
    layout_key: t.Optional(
      t.Union([
        t.String({
          example: 'default',
          description:
            'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
        }),
        t.Null(),
      ]),
    ),
    pre_content: t.Optional(
      t.Union([
        t.String({
          description:
            'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { layout_key: 'default' },
    title: 'EmailTemplateSettings',
    description:
      'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
  },
)

export const EnvironmentSchema = t.Object(
  {
    created_at: t.Date({ description: 'The timestamp of when the environment was created.' }),
    deleted_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of when the environment was deleted.' }),
        t.Null(),
      ]),
    ),
    hide_pii_data: t.Optional(
      t.Boolean({
        description:
          'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        default: false,
      }),
    ),
    label_color: t.Optional(
      t.Union([
        t.String({
          description: 'The color of the environment label to display in the dashboard.',
        }),
        t.Null(),
      ]),
    ),
    last_commit_at: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp of the most-recent commit in the environment.' }),
        t.Null(),
      ]),
    ),
    name: t.String({
      description: 'A human-readable name for the environment. Cannot exceed 255 characters.',
    }),
    order: t.Integer({
      maximum: 9007199254740991,
      description:
        'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
    }),
    owner: t.UnionEnum(['system', 'user'], {
      example: 'user',
      description:
        "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
      default: undefined,
    }),
    slug: t.String({
      description: 'A unique slug for the environment. Cannot exceed 255 characters.',
    }),
    updated_at: t.Date({ description: 'The timestamp of when the environment was last updated.' }),
    visibility: t.UnionEnum(['visible', 'hidden'], {
      example: 'visible',
      description: 'Whether the environment is part of the account catalog.',
      default: undefined,
    }),
  },
  {
    example: {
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
    title: 'Environment',
    description: 'An environment object.',
  },
)

export const CommitAllResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the commit operation.' }) },
  {
    example: { result: 'success' },
    title: 'CommitAllResponse',
    description: 'The response from committing all changes.',
  },
)

export const WrappedCommitResponseSchema = t.Object(
  { commit: CommitSchema, promote_group: PromoteGroupSchema },
  {
    example: {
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
    title: 'WrappedCommitResponse',
    description: 'Wraps the Commit response under the `commit` key.',
  },
)

export const PaginatedReusableRequestResponseSchema = t.Object(
  {
    entries: t.Array(ReusableRequestSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedReusableRequestResponse',
    description:
      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
  },
)

export const PaginatedCommitResponseSchema = t.Object(
  {
    entries: t.Array(CommitSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedCommitResponse',
    description: 'A paginated list of Commit. Contains a list of entries and page information.',
  },
)

export const WrappedTagResponseSchema = t.Object(
  { tag: TagSchema },
  {
    example: {
      tag: {
        color: '#3B82F6',
        created_at: '2021-01-01T00:00:00Z',
        description: 'Billing-related workflows',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
    title: 'WrappedTagResponse',
    description: 'Wraps the Tag response under the `tag` key.',
  },
)

export const HeadlessAccountCreateRequestSchema = t.Object(
  {
    proof_of_work: t.Optional(
      t.Object(
        {
          challenge: t.String({ description: 'The challenge, as issued.' }),
          nonce: t.String({
            maxLength: 64,
            description: 'The nonce that solves the challenge, at most 64 bytes.',
          }),
        },
        { description: 'A challenge from the challenge endpoint and the nonce that solves it.' },
      ),
    ),
  },
  {
    example: {
      proof_of_work: {
        challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
        nonce: '1048213',
      },
    },
    title: 'HeadlessAccountCreateRequest',
    description: 'The solved proof-of-work challenge, when one is required.',
  },
)

export const PaginatedPartialResponseSchema = t.Object(
  {
    entries: t.Array(PartialSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedPartialResponse',
    description: 'A paginated list of Partial. Contains a list of entries and page information.',
  },
)

export const WrappedGoalAttachmentRequestRequestSchema = t.Object(
  { attachment: GoalAttachmentRequestSchema },
  {
    example: { attachment: { attribution_window_days: 7 } },
    title: 'WrappedGoalAttachmentRequestRequest',
    description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
  },
)

export const PaginatedChannelResponseSchema = t.Object(
  {
    entries: t.Array(ChannelSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedChannelResponse',
    description: 'A paginated list of Channel. Contains a list of entries and page information.',
  },
)

export const PaginatedEnvironmentResponseSchema = t.Object(
  {
    entries: t.Array(EnvironmentSchema, { description: 'A list of entries.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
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
    title: 'PaginatedEnvironmentResponse',
    description:
      'A paginated list of Environment. Contains a list of entries and page information.',
  },
)

export const ArchiveBroadcastResponseSchema = t.Object(
  { result: t.String({ example: 'success', description: 'The result of the archive operation.' }) },
  {
    example: { result: 'success' },
    title: 'ArchiveBroadcastResponse',
    description: 'The response from archiving a broadcast.',
  },
)

export const PromoteAllResponseSchema = t.Object(
  {
    promote_group: t.Union([PromoteGroupSchema, t.Null()]),
    result: t.String({ example: 'success', description: 'The result of the promote operation.' }),
  },
  {
    example: {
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
    title: 'PromoteAllResponse',
    description: 'The response from promoting all changes.',
  },
)
